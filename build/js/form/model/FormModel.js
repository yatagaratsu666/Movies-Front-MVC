import Subject from "../../shared/Observer/Subject.js";
export default class FormModel extends Subject {
    formsInfo;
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
    getFormsInfo = () => this.formsInfo;
    fetchFormInfo = async () => {
        return this.formsInfo;
    };
    initComponent = async () => {
        this.formsInfo = await this.fetchFormInfo();
        this.notifyAllObservers();
    };
}
