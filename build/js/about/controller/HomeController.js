export default class HomeController {
    model;
    view;
    constructor(model, view) {
        this.model = model;
        this.view = view;
    }
    initComponent = () => {
        this.model.initComponent();
        const message = this.model.getWelcomeMessage();
        this.view.render(message);
    };
}
