import Subject from '../../shared/Observer/Subject.js';
export default class MenuModel extends Subject {
    menus;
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
    getMenus = () => this.menus;
    fetchMenus = async () => {
        return this.menus;
    };
    setActiveMenu = (label) => {
        this.menus = this.menus.map((menu) => ({
            ...menu,
            active: menu.label === label,
        }));
        this.notifyAllObservers();
    };
    initComponent = async () => {
        this.menus = await this.fetchMenus();
        this.notifyAllObservers();
    };
}
