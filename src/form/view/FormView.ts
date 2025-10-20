import Observer from '../../shared/Observer/Observer.js'
import FormModel from '../model/FormModel.js'
import FormTemplate from '../template/FormTemplate.js'

export default class FormView extends Observer<FormModel> {
  private readonly formTemplate: FormTemplate

  constructor(private readonly parent: HTMLElement, formModel: FormModel) {
    super(formModel)
    this.formTemplate = new FormTemplate(
      (this.subject as FormModel).getFormsInfo()
    )
  }

  override readonly update = () => {
    this.render()
  }

  readonly initComponent = () => {}

  readonly render = () => {
    this.formTemplate.setForm((this.subject as FormModel).getFormsInfo())
    this.parent.innerHTML += this.formTemplate.getFormsHTML()
  }
}
