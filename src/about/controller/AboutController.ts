import AboutModel from '../model/AboutModel.js'
import AboutView from '../view/AboutView.js'

export default class ErrorController {
  constructor(
    private readonly model: AboutModel,
    private readonly view: AboutView
  ) {
    console.log('ErrorController')
  }

  readonly initComponent = async () => {
    await this.model.initComponent()
    this.view.initComponent()
  }
}
