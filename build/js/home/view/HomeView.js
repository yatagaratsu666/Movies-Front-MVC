import HomeTemplate from "../template/HomeTemplate.js";
export default class HomeView {
    parent;
    constructor(parent) {
        this.parent = parent;
    }
    render = (welcomeMessage) => {
        this.parent.innerHTML = "";
        const template = new HomeTemplate(welcomeMessage);
        this.parent.appendChild(template.getHTML());
    };
}
