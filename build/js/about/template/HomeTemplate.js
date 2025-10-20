export default class HomeTemplate {
    welcomeMessage;
    constructor(welcomeMessage) {
        this.welcomeMessage = welcomeMessage;
    }
    getHTML = () => {
        const div = document.createElement("div");
        div.classList.add("home-container");
        div.innerHTML = `
      <div class="song">
        <h3>${this.welcomeMessage} Bienvenido a Rental Movies UPB</h3>
        <p>Donde no hay nada relevante por ver</p>
      </div>
    `;
        return div;
    };
}
