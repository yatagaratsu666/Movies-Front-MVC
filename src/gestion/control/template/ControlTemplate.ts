import Element from "../types/element";

export default class ControlTemplate {
  constructor(private options: Element[]) {}

  readonly setOptions = (options: Element[]) => {
    this.options = options;
    console.log(this.options);
  };

  readonly getHTML = (): HTMLElement => {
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
