export default class FormController {
    model;
    view;
    constructor(model, view) {
        this.model = model;
        this.view = view;
        console.log("FormController");
    }
    initComponent = async () => {
        await this.model.initComponent();
        this.view.initComponent();
        setTimeout(() => this.setupModalEvents(), 0);
    };
    setupModalEvents = () => {
        const form = document.getElementById("formulario");
        const modal = document.getElementById("modal");
        const closeBtn = document.getElementById("closeModal");
        if (!form || !modal || !closeBtn)
            return;
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            modal.style.display = "flex";
        });
        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
        modal.addEventListener("click", (e) => {
            if (e.target === modal)
                modal.style.display = "none";
        });
    };
}
