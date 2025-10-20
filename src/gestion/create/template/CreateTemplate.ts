export default class CreateTemplate {
  readonly getHTML = (): HTMLFormElement => {
    const form = document.createElement("form");
    form.id = "form-create";

    form.innerHTML = `
      <div class="create-container">
        <div class="form-create">
          <label>Precio</label>
          <input type="number" id="price" required><br>

          <label>Título</label>
          <input type="text" id="title" required><br>

          <label>Año</label>
          <input type="number" id="year" required><br>

          <label>Puntuación</label>
          <input type="number" step="0.1" min="0" max="5" id="score" required><br>

          <label>Reparto (separado por comas)</label>
          <input type="text" id="cast" required><br>

          <label>Géneros (separado por comas)</label>
          <input type="text" id="genres" required><br>

          <label>Descripción</label>
          <textarea id="extract" rows="3"></textarea><br>

          <label>Miniatura (nombre de imagen)</label>
          <input type="text" id="thumbnail"><br>

          <button type="submit">✅ Crear Película</button>
        </div>
      </div>
    `;
    return form;
  };
}
