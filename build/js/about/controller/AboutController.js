export default class ErrorController {
    model;
    view;
    constructor(model, view) {
        this.model = model;
        this.view = view;
        console.log('ErrorController');
    }
    initComponent = async () => {
        await this.model.initComponent();
        this.view.initComponent();
    };
}
