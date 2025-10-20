export default class IndexView {
    body;
    main;
    nav;
    navRight;
    constructor() {
        this.body = document.body;
        this.main = this.body.querySelector('main');
        this.nav = this.body.querySelector('nav')?.getElementsByClassName('nav-btn-left')[0];
        this.navRight = this.body.querySelector('nav')?.getElementsByClassName('nav-btn-right')[0];
    }
    getMainHTML = () => this.main;
    getNavHTML = () => this.nav;
    getNavRightHTML = () => this.navRight;
    initComponent = () => { };
}
