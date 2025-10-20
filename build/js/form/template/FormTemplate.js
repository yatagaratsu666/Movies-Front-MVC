export default class FormTemplate {
    form;
    constructor(form) {
        this.form = form;
    }
    setForm = (forms) => {
        this.form = forms;
    };
    getFormsHTML = () => `
    <div class="form-container">
      <form name="formulario" action="">
      <h2>Formulario</h2>      
      ${this.form.map((form) => this.getFormHTML(form)).join("")}
      <button type="submit">Enviar</button>
      </form>
    </div>
  `;
    getFormHTML = (form) => {
        if (form.options && form.options.length > 0) {
            return `
      <div class="form-card">
        <label class="form-label">${form.title}</label>
        <select class="form-input" name="${form.title}">
          ${form.options
                .map((option) => `<option value="${option}">${option}</option>`)
                .join("")}
        </select>
      </div>
    `;
        }
        return `
    <div class="form-card">
      <label class="form-label">${form.title}</label>
      <input class="form-input" type="${form.type}" name="${form.title}" />
    </div>
  `;
    };
}
