import ControlController from "../controller/ControlController.js";
import ControlModel from "../model/ControlModel.js";
import ControlView from "../view/ControlView.js";

export default class ControlFactory {
    static readonly create = (parent: HTMLElement) => {
        const model = new ControlModel()
        const view = new ControlView(parent)
        return new ControlController(model, view)
    }
}