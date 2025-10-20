import MenuModel from '../model/MenuModel.js'
import MenuView from '../view/MenuView.js'

export default class MenuController {
  constructor(
    private readonly model: MenuModel,
    private readonly view: MenuView
  ) {
    console.log('MenuController')
  }

  readonly initComponent = async () => {
    await this.model.initComponent()
    this.view.bindClickHandler(this.handleMenuClick)
    this.view.initComponent()
  }

  private readonly handleMenuClick = (label: string): void => {
    this.model.setActiveMenu(label)
  }
}