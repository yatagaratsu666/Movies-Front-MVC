import ErrorModel from '../model/ErrorModel.js'
import ErrorView from '../view/ErrorView.js'

export default class ErrorController {
  constructor(
    private readonly model: ErrorModel,
    private readonly view: ErrorView
  ) {
    console.log('ErrorController')
  }

  readonly initComponent = async () => {
    await this.model.initComponent()
    this.view.initComponent()
  }
}

