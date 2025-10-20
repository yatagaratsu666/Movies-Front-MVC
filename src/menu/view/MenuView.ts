import Observer from '../../shared/Observer/Observer.js'
import MenuModel from '../model/MenuModel.js'
import MenuTemplate from '../template/MenuTemplate.js'

export default class MenuView extends Observer<MenuModel> {
  private readonly menuTemplate: MenuTemplate
  private onMenuClick?: (label: string) => void

  constructor(private readonly parent: HTMLElement, menuModel: MenuModel) {
    super(menuModel)
    this.menuTemplate = new MenuTemplate(
      (this.subject as MenuModel).getMenus()
    )
  }

  override readonly update = () => {
    this.render()
  }

  readonly initComponent = () => {}

  readonly render = () => {
    this.menuTemplate.setMenu((this.subject as MenuModel).getMenus())
    this.parent.innerHTML = this.menuTemplate.getMenusHTML()
    this.bindMenuEvents()
  }

  private readonly bindMenuEvents = () => {
    const links = this.parent.querySelectorAll('a')
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault()
        const label = (e.target as HTMLElement).textContent || ''
        this.onMenuClick?.(label)
        window.location.hash = link.getAttribute('href') || '#'
      })
    })
  }

  readonly bindClickHandler = (handler: (label: string) => void) => {
    this.onMenuClick = handler
  }
}
