import HomeTemplate from "../template/HomeTemplate.js";

export default class HomeView {
  constructor(private readonly parent: HTMLElement) {}

  readonly render = (welcomeMessage: string) => {
    this.parent.innerHTML = "";
    const template = new HomeTemplate(welcomeMessage);
    this.parent.appendChild(template.getHTML());
  };
}
