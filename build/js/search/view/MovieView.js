export default class SearchView {
    model;
    form;
    input;
    constructor(model, container) {
        this.model = model;
        this.form = container.querySelector('#search');
        this.input = this.form.querySelector('input');
        this.initEvents();
    }
    initEvents = () => {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = this.input.value.trim();
            if (!query)
                return;
            this.model.search(query);
        });
    };
}
