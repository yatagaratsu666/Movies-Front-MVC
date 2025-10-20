import MenuController from '../controller/MenuController.js';
import MenuModel from '../model/MenuModel.js';
import MenuView from '../view/MenuView.js';
export default class MenuFactory {
    static create = (parent) => {
        const model = new MenuModel();
        if (!model) {
            throw new Error('MovieModel not found');
        }
        const view = new MenuView(parent, model);
        if (!view) {
            throw new Error('MovieView not found');
        }
        const controller = new MenuController(model, view);
        if (!controller) {
            throw new Error('MovieController not found');
        }
        return controller;
    };
}
