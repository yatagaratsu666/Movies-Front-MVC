import Observer from '../../shared/Observer/Observer.js';
import AboutTemplate from '../template/AboutTemplate.js';
export default class AboutView extends Observer {
    parent;
    aboutTemplate;
    constructor(parent, aboutModel) {
        super(aboutModel);
        this.parent = parent;
        this.aboutTemplate = new AboutTemplate(this.subject.getAboutInfo());
    }
    update = () => {
        this.render();
    };
    initComponent = () => { };
    render = () => {
        this.aboutTemplate.setAbout(this.subject.getAboutInfo());
        this.parent.innerHTML += this.aboutTemplate.getAboutHTML();
    };
}
