export default class AboutController {
    model;
    view;
    constructor(model, view) {
        this.model = model;
        this.view = view;
    }
    initComponent = async () => {
        await this.model.initComponent();
        const aboutInfo = this.model.getAboutInfo();
        if (aboutInfo)
            this.view.render(aboutInfo);
    };
}
