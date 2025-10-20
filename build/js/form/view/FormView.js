import Observer from '../../shared/Observer/Observer.js';
import FormTemplate from '../template/FormTemplate.js';
export default class FormView extends Observer {
    parent;
    formTemplate;
    constructor(parent, formModel) {
        super(formModel);
        this.parent = parent;
        this.formTemplate = new FormTemplate(this.subject.getFormsInfo());
    }
    update = () => {
        this.render();
    };
    initComponent = () => { };
    render = () => {
        this.formTemplate.setForm(this.subject.getFormsInfo());
        this.parent.innerHTML += this.formTemplate.getFormsHTML();
    };
}
