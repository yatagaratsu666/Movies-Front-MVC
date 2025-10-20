export default class ControlTemplate {
    options;
    constructor(options) {
        this.options = options;
    }
    setOptions = (options) => {
        this.options = options;
        console.log(this.options);
    };
    getHTML = () => {
        const form = document.createElement("crud");
        form.id = "cruds";
        form.innerHTML = `
<section class="crud-container">
    <div class="crud-header">
        <h2>Panel de Gestión</h2>
    </div>
    <div class="create-movie">
        <button type="submit" id="create">Crear</button>
    </div>
    <div class="update-movie">
        <button type="submit" id="update">Actualizar</button>
    </div>
    <div class="delete-movie">
        <button type="submit" id="delete">Borrar</button>
    </div>
</section>
        `;
        return form;
    };
}
