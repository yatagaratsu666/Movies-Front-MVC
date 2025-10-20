import ControlTemplate from "../template/ControlTemplate.js"
import Element from "../types/element.js"

export default class ControlView {
    private readonly template: ControlTemplate

    constructor(private readonly parent: HTMLElement) {
        this.template = new ControlTemplate([])
    }

      readonly initComponent = (menu: Element[]) => {
        this.template.setOptions(menu)
        this.parent.appendChild(this.template.getHTML())
      }
      
      readonly getMainHTML = (): HTMLElement => this.parent
      
    readonly render = () => {
        this.parent.innerHTML = ''
        this.parent.appendChild(this.template.getHTML())
    }
}