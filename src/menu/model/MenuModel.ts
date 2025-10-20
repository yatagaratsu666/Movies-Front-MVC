import Subject from '../../shared/Observer/Subject.js'
import Menu from '../types/Menu.js'
import MenuView from '../view/MenuView.js'

export default class MenuModel extends Subject<MenuView> {
  private menus: Menu[];

  constructor() {
    super();
    this.menus = [
      { label: "Home", url: "#home", active: false },
      { label: "Rents", url: "#rentals", active: true },
      { label: "About", url: "#about", active: false },
      { label: "Login", url: "#login", active: false },
      { label: "Control", url: "#control", active: false },
    ];
  }

  readonly getMenus = (): Menu[] => this.menus;

  readonly fetchMenus = async (): Promise<Menu[]> => {
    return this.menus;
  };

  readonly setActiveMenu = (label: string): void => {
    this.menus = this.menus.map((menu) => ({
      ...menu,
      active: menu.label === label,
    }));
    this.notifyAllObservers();
  };

  readonly initComponent = async (): Promise<void> => {
    this.menus = await this.fetchMenus();
    this.notifyAllObservers();
  };
}
