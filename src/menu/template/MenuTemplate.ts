import Menu from "../types/Menu.js";

export default class MenuTemplate {
  constructor(private menu: Menu[]) {}

  readonly setMenu = (menus: Menu[]) => {
    this.menu = menus;
  };

  readonly getMenusHTML = (): string => `
    <menu>
    <ul>
        ${this.menu.map((menu) => this.getMenuHTML(menu)).join("")}
        </ul>
    </menu>
    `;

  readonly getMenuHTML = (menu: Menu): string => `
  <li><a class="${menu.active ? "active" : ""}" href="${menu.url}">${menu.label}</a></li>
    `;
}
