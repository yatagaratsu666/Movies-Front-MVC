import FormModel from "../model/FormModel.js";
import FormView from "../view/FormView.js";

export default class FormController {
  constructor(
    private readonly model: FormModel,
    private readonly view: FormView
  ) {
    console.log("FormController");
  }

  readonly initComponent = async () => {
    await this.model.initComponent();
    this.view.initComponent();

    setTimeout(() => this.setupModalEvents(), 0);
  };

  private readonly setupModalEvents = (): void => {
    const form = document.getElementById("formulario");
    const modal = document.getElementById("modal");
    const closeBtn = document.getElementById("closeModal");

    if (!form || !modal || !closeBtn) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      modal.style.display = "flex";
    });

    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });
  };
}
