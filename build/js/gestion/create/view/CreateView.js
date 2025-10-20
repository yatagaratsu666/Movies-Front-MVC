import Observer from "../../../shared/Observer/Observer.js";
import CreateTemplate from "../template/CreateTemplate.js";
export default class CreateView extends Observer {
    parent;
    formElement;
    constructor(parent, model) {
        super(model);
        this.parent = parent;
    }
    update = () => {
        console.log("✅ Película creada:", this.subject.getMovie());
    };
    render = () => {
        this.parent.innerHTML = "";
        const template = new CreateTemplate();
        this.formElement = template.getHTML();
        this.parent.appendChild(this.formElement);
    };
    getForm = () => {
        return this.formElement ?? null;
    };
}
