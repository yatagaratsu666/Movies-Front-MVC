export default class CreateController {
    model;
    view;
    constructor(model, view) {
        this.model = model;
        this.view = view;
    }
    initComponent = () => {
        this.model.initComponent();
        this.view.render();
        this.setupFormSubmit();
    };
    setupFormSubmit = () => {
        const form = this.view.getForm();
        if (!form)
            return;
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const movie = {
                price: Number(document.getElementById("price").value),
                title: document.getElementById("title").value,
                year: Number(document.getElementById("year").value),
                score: Number(document.getElementById("score").value),
                cast: document.getElementById("cast").value.split(",").map(c => c.trim()),
                genres: document.getElementById("genres").value.split(",").map(g => g.trim()),
                extract: document.getElementById("extract").value,
                thumbnail: document.getElementById("thumbnail").value,
            };
            this.model.setMovie(movie);
            form.reset();
        });
    };
}
