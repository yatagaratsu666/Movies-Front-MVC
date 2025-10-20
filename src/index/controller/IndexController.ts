import MenuController from "../../menu/controller/MenuController.js";
import MenuFactory from "../../menu/factory/MenuFactory.js";
import MovieController from "../../movie/controller/MovieController.js";
import MovieFactory from "../../movie/factory/MovieFactory.js";
import IndexModel from "../model/IndexModel.js";
import IndexView from "../view/IndexView.js";
import SearchFactory from "../../search/factory/SearchFactory.js";
import Observer from "../../shared/Observer/Observer.js";
import SearchController from "../../search/controller/SearchController.js";
import HomeController from "../../home/controller/HomeController.js";
import HomeFactory from "../../home/factory/HomeFactory.js";
import AboutController from "../../about/controller/AboutController.js";
import AboutFactory from "../../about/factory/AboutFactory.js";
import ErrorController from "../../error/controller/ErrorController.js";
import ErrorFactory from "../../error/factory/ErrorFactory.js";
import FormController from "../../form/controller/FormController.js";
import FormFactory from "../../form/factory/FormFactory.js";
import ControlController from "../../gestion/control/controller/ControlController.js";
import CreateController from "../../gestion/create/controller/CreateController.js";
import ControlFactory from "../../gestion/control/factory/ControlFactory.js";
import CreateFactory from "../../gestion/create/factory/CreateFactory.js";

export default class IndexController {
  private readonly movie: MovieController;
  private readonly menu: MenuController;
  private readonly search: SearchController;
  private readonly home: HomeController;
  private readonly about: AboutController;
  private readonly error: ErrorController;
  private readonly form: FormController;
  private readonly control: ControlController;
  private readonly create: CreateController;

  constructor(
    private readonly model: IndexModel,
    private readonly view: IndexView
  ) {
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

  readonly initComponent = (): void => {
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

  private readonly getNormalizedHash = (): string => {
    const h = window.location.hash || "#/home";
    if (!h.startsWith("#")) return "#/home";
    let noHash = h.slice(1);
    if (!noHash.startsWith("/")) noHash = "/" + noHash;
    return "#" + noHash;
  };

  private readonly handleRouting = (): void => {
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
