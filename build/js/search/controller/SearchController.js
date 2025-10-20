import SearchModel from '../model/SearchModel.js';
import SearchView from '../view/MovieView.js';
export default class SearchController {
    model;
    view;
    constructor(container, movieModel) {
        this.model = new SearchModel();
        const targetContainer = container || document.querySelector('#search-container');
        if (targetContainer) {
            this.view = new SearchView(this.model, targetContainer);
        }
        if (movieModel) {
            this.model.attach({
                update: () => {
                    const q = this.model.getQuery();
                    movieModel.filterMovies(q);
                },
            });
        }
    }
    initComponent = () => {
        if (!this.view) {
            const container = document.querySelector('#search-container');
            if (container) {
                this.view = new SearchView(this.model, container);
            }
            else {
                return;
            }
        }
        const form = document.querySelector('#search');
        if (!form) {
            return;
        }
        const input = form.querySelector('input');
        if (!input) {
            return;
        }
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = input.value.trim();
            this.model.setQuery(query);
        });
    };
    getModel = () => this.model;
}
