import MenuFactory from "../../menu/factory/MenuFactory.js";
import MovieFactory from "../../movie/factory/MovieFactory.js";
import SearchFactory from "../../search/factory/SearchFactory.js";
import Observer from "../../shared/Observer/Observer.js";
import HomeFactory from "../../home/factory/HomeFactory.js";
import AboutFactory from "../../about/factory/AboutFactory.js";
import ErrorFactory from "../../error/factory/ErrorFactory.js";
import FormFactory from "../../form/factory/FormFactory.js";
import ControlFactory from "../../gestion/control/factory/ControlFactory.js";
import CreateFactory from "../../gestion/create/factory/CreateFactory.js";
export default class IndexController {
    model;
    view;
    movie;
    menu;
    search;
    home;
    about;
    error;
    form;
    control;
    create;
    constructor(model, view) {
        this.model = model;
        this.view = view;
        const mainContainer = this.view.getMainHTML();
        const menuContainer = this.view.getNavHTML();
        this.movie = MovieFactory.create(mainContainer);
        this.menu = MenuFactory.create(menuContainer);
        this.search = SearchFactory.create(this.view.getNavRightHTML());
        this.about = AboutFactory.create(mainContainer);
        this.error = ErrorFactory.create(mainContainer);
        this.home = HomeFactory.create(mainContainer);
        this.form = FormFactory.create(mainContainer);
        this.control = ControlFactory.create(mainContainer);
        this.create = CreateFactory.create(mainContainer);
    }
    initComponent = () => {
        this.model.initComponent();
        this.view.initComponent();
        this.menu.initComponent();
        this.movie.initComponent();
        this.search.initComponent();
        this.home.initComponent();
        this.about.initComponent();
        this.error.initComponent();
        this.form.initComponent();
        this.control.initComponent();
        this.create.initComponent();
        const searchModel = this.search.getModel();
        const movieModel = this.movie.getModel();
        new Observer(searchModel, () => {
            const query = searchModel.getQuery();
            movieModel.filterMovies(query);
        });
        window.addEventListener("hashchange", this.handleRouting);
        this.handleRouting();
    };
    getNormalizedHash = () => {
        const h = window.location.hash || "#/home";
        if (!h.startsWith("#"))
            return "#/home";
        let noHash = h.slice(1);
        if (!noHash.startsWith("/"))
            noHash = "/" + noHash;
        return "#" + noHash;
    };
    handleRouting = () => {
        const main = this.view.getMainHTML();
        const hash = this.getNormalizedHash();
        main.innerHTML = "";
        switch (hash) {
            case "#/home":
                this.home.initComponent();
                break;
            case "#/rentals":
                this.movie.initComponent();
                break;
            case "#/about":
                this.about.initComponent();
                break;
            case "#/login":
                this.form.initComponent();
                break;
            case "#/control":
                this.control.initComponent();
                break;
            default:
                this.error.initComponent();
                break;
        }
    };
}
