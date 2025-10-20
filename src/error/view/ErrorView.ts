import Observer from '../../shared/Observer/Observer.js'
import ErrorModel from '../model/ErrorModel.js'
import ErrorTemplate from '../template/ErrorTemplate.js'

export default class ErrorView extends Observer<ErrorModel> {
  private readonly errorTemplate: ErrorTemplate

  constructor(private readonly parent: HTMLElement, errorModel: ErrorModel) {
    super(errorModel)
    this.errorTemplate = new ErrorTemplate(
      (this.subject as ErrorModel).getErrors()
    )
  }

  override readonly update = () => {
    this.render()
  }

  readonly initComponent = () => {}

  readonly render = () => {
    this.errorTemplate.setError((this.subject as ErrorModel).getErrors())
    this.parent.innerHTML += this.errorTemplate.getErrorsHTML()
  }
}
