import Observer from '../../shared/Observer/Observer.js';
import ErrorTemplate from '../template/ErrorTemplate.js';
export default class ErrorView extends Observer {
    parent;
    errorTemplate;
    constructor(parent, errorModel) {
        super(errorModel);
        this.parent = parent;
        this.errorTemplate = new ErrorTemplate(this.subject.getErrors());
    }
    update = () => {
        this.render();
    };
    initComponent = () => { };
    render = () => {
        this.errorTemplate.setError(this.subject.getErrors());
        this.parent.innerHTML += this.errorTemplate.getErrorsHTML();
    };
}
