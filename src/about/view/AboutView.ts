import Observer from '../../shared/Observer/Observer.js'
import AboutModel from '../model/AboutModel.js'
import AboutTemplate from '../template/AboutTemplate.js'

export default class AboutView extends Observer<AboutModel> {
  private readonly aboutTemplate: AboutTemplate

  constructor(private readonly parent: HTMLElement, aboutModel: AboutModel) {
    super(aboutModel)
    this.aboutTemplate = new AboutTemplate(
      (this.subject as AboutModel).getAboutInfo()
    )
  }

  override readonly update = () => {
    this.render()
  }

  readonly initComponent = () => {}

  readonly render = () => {
    this.aboutTemplate.setAbout((this.subject as AboutModel).getAboutInfo())
    this.parent.innerHTML += this.aboutTemplate.getAboutHTML()
  }
}
