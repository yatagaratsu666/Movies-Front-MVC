import Form from "../types/Form.js";

export default class FormTemplate {
  constructor(private form: Form[]) {}

  readonly setForm = (forms: Form[]) => {
    this.form = forms;
  };

  readonly getFormsHTML = (): string => `
    <div class="form-container">
      <form name="formulario" action="">
      <h2>Formulario</h2>      
      ${this.form.map((form) => this.getFormHTML(form)).join("")}
      <button type="submit">Enviar</button>
      </form>
    </div>
  `;
  
  readonly getFormHTML = (form: Form): string => {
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

  /* readonly getFormHTML = (form: Form): string => `
  <div class="form-card">
    <label class="form-label">${form.title}</label>
    <input class="form-input" type="${form.type}" name="${form.title}"/>
  </div>
`;*/
}
