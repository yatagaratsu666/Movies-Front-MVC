export default class MenuTemplate {
    menu;
    constructor(menu) {
        this.menu = menu;
    }
    setMenu = (menus) => {
        this.menu = menus;
    };
    getMenusHTML = () => `
    <menu>
    <ul>
        ${this.menu.map((menu) => this.getMenuHTML(menu)).join("")}
        </ul>
    </menu>
    `;
    getMenuHTML = (menu) => `
  <li><a class="${menu.active ? "active" : ""}" href="${menu.url}">${menu.label}</a></li>
    `;
}
