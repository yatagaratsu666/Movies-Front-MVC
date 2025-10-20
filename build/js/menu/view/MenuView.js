import Observer from '../../shared/Observer/Observer.js';
import MenuTemplate from '../template/MenuTemplate.js';
export default class MenuView extends Observer {
    parent;
    menuTemplate;
    onMenuClick;
    constructor(parent, menuModel) {
        super(menuModel);
        this.parent = parent;
        this.menuTemplate = new MenuTemplate(this.subject.getMenus());
    }
    update = () => {
        this.render();
    };
    initComponent = () => { };
    render = () => {
        this.menuTemplate.setMenu(this.subject.getMenus());
        this.parent.innerHTML = this.menuTemplate.getMenusHTML();
        this.bindMenuEvents();
    };
    bindMenuEvents = () => {
        const links = this.parent.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const label = e.target.textContent || '';
                this.onMenuClick?.(label);
                window.location.hash = link.getAttribute('href') || '#';
            });
        });
    };
    bindClickHandler = (handler) => {
        this.onMenuClick = handler;
    };
}
