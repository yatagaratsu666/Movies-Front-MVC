export default class IndexView {
  private readonly body: HTMLElement
  private readonly main: HTMLElement
  private readonly nav: HTMLElement
  private readonly navRight: HTMLElement

  constructor() {
    this.body = document.body
    this.main = this.body.querySelector('main') as HTMLElement

    this.nav = this.body.querySelector('nav')?.getElementsByClassName('nav-btn-left')[0] as HTMLElement

    this.navRight = this.body.querySelector('nav')?.getElementsByClassName('nav-btn-right')[0] as HTMLElement
  }

  readonly getMainHTML = (): HTMLElement => this.main

  readonly getNavHTML = (): HTMLElement => this.nav

  readonly getNavRightHTML = (): HTMLElement => this.navRight

  readonly initComponent = () => {}
}
