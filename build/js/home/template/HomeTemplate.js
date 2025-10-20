export default class HomeTemplate {
    welcomeMessage;
    constructor(welcomeMessage) {
        this.welcomeMessage = welcomeMessage;
    }
    getHTML = () => {
        const div = document.createElement("div");
        div.classList.add("home-container");
        div.innerHTML = `
      <div class="home-card">
        <img src="https://cdn-icons-png.flaticon.com/512/4987/4987504.png">
        <h3>${this.welcomeMessage} Bienvenido a Rental Movies UPB</h3>
        <p>Donde no hay nada relevante por ver :)</p>
      </div>
    `;
        return div;
    };
}
