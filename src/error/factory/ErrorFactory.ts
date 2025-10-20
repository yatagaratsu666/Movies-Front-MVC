import ErrorModel from '../model/ErrorModel.js'
import ErrorController from '../controller/ErrorController.js'
import ErrorView from '../view/ErrorView.js'

export default class ErrorFactory {
  static create(parent: HTMLElement): ErrorController {
    const model = new ErrorModel()
    const view = new ErrorView(parent, model)
    return new ErrorController(model, view)
  }
}