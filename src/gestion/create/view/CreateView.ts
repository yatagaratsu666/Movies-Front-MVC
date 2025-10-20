import Observer from "../../../shared/Observer/Observer.js";
import CreateModel from "../model/CreateModel.js";
import CreateTemplate from "../template/CreateTemplate.js";

export default class CreateView extends Observer<CreateModel> {
  private formElement?: HTMLFormElement;

  constructor(private readonly parent: HTMLElement, model: CreateModel) {
    super(model);
  }

  override update = (): void => {
    console.log("✅ Película creada:", (this.subject as CreateModel).getMovie());
  };

  readonly render = (): void => {
    this.parent.innerHTML = "";
    const template = new CreateTemplate();
    this.formElement = template.getHTML();
    this.parent.appendChild(this.formElement);
  };

  readonly getForm = (): HTMLFormElement | null => {
    return this.formElement ?? null;
  };
}
