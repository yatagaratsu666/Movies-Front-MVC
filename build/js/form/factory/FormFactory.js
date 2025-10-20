import AboutController from '../controller/FormController.js';
import AboutModel from '../model/FormModel.js';
import AboutView from '../view/FormView.js';
export default class FormFactory {
    static create(parent) {
        const model = new AboutModel();
        const view = new AboutView(parent, model);
        return new AboutController(model, view);
    }
}
