import Subject from "../../shared/Observer/Subject.js";
import Form from "../types/Form.js";
import FormView from "../view/FormView.js";

export default class FormModel extends Subject<FormView> {
  private formsInfo: Form[];

  constructor() {
    super();
    this.formsInfo = [
      {
        title: "Nombre",
        type: "text",
      },
      {
        title: "Apellido",
        type: "text",
      },
      {
        title: "Qué prefieres más?",
        type: "text",
        options: [
          "ayuda",
          "no se",
          "una miku"
        ]
      }
    ];
  }

  readonly getFormsInfo = (): Form[] => this.formsInfo;

  readonly fetchFormInfo = async (): Promise<Form[]> => {
    return this.formsInfo;
  };

  readonly initComponent = async (): Promise<void> => {
    this.formsInfo = await this.fetchFormInfo();
    this.notifyAllObservers();
  };
}
