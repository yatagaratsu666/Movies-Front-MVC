import CreateController from "../../create/controller/CreateController.js";
import CreateFactory from "../../create/factory/CreateFactory.js";
import ControlModel from "../model/ControlModel.js";
import ControlView from "../view/ControlView.js";

export default class ControlController {
  private readonly create: CreateController;

  constructor(
    private readonly model: ControlModel,
    private readonly view: ControlView
  ) {
    const mainContainer = this.view.getMainHTML();
    this.create = CreateFactory.create(mainContainer); 
  }

  readonly initComponent = () => {
    this.renderCrud(); 
  };


  private readonly renderCrud = (): void => {
    this.model.initComponent();
    this.view.initComponent(this.model.getOptions());
    this.setupEvents(); 
  };


  private readonly setupEvents = (): void => {
    const createBtn = document.getElementById("create");
    if (createBtn) {
      createBtn.addEventListener("click", (e) => {
        e.preventDefault();
        this.renderCreate(); 
      });
    }
  };

  private readonly renderCreate = (): void => {
    const main = this.view.getMainHTML();
    main.innerHTML = "";
    this.create.initComponent();
  };
}