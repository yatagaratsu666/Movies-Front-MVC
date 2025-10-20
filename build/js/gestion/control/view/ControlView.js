import ControlTemplate from "../template/ControlTemplate.js";
export default class ControlView {
    parent;
    template;
    constructor(parent) {
        this.parent = parent;
        this.template = new ControlTemplate([]);
    }
    initComponent = (menu) => {
        this.template.setOptions(menu);
        this.parent.appendChild(this.template.getHTML());
    };
    getMainHTML = () => this.parent;
    render = () => {
        this.parent.innerHTML = '';
        this.parent.appendChild(this.template.getHTML());
    };
}
