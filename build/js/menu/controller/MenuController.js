export default class MenuController {
    model;
    view;
    constructor(model, view) {
        this.model = model;
        this.view = view;
        console.log('MenuController');
    }
    initComponent = async () => {
        await this.model.initComponent();
        this.view.bindClickHandler(this.handleMenuClick);
        this.view.initComponent();
    };
    handleMenuClick = (label) => {
        this.model.setActiveMenu(label);
    };
}
