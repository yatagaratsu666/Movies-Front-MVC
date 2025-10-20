import Error from "../types/Error.js";

export default class MenuTemplate {
  constructor(private errors: Error[]) {}

  readonly setError = (errors: Error[]): void => {
    this.errors = errors;
  };

  readonly getErrorsHTML = (): string => `
    <div class="error-list">
      ${this.errors.map((error) => this.getErrorHTML(error)).join("")}
    </div>
  `;

  readonly getErrorHTML = (error: Error): string => `
    <div class="error-card">
      <img src="${error.image}" alt="${error.name}" 
           class="error-image" 
           onerror="this.onerror=null;this.src='./asset/img/not-icon.png';">
      <div class="error-info">
        <h3 class="error-name">${error.name}</h3>
        <p class="error-desc">${error.description}</p>
        <span class="error-code">Código del error: ${error.statusCode}</span>
      </div>
    </div>
  `;
}
