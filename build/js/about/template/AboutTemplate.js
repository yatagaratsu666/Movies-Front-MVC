export default class AboutTemplate {
    about;
    constructor(about) {
        this.about = about;
    }
    setAbout = (about) => {
        this.about = about;
    };
    getAge = (birthdate) => {
        const today = new Date();
        let age = today.getFullYear() - birthdate.getFullYear();
        const m = today.getMonth() - birthdate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthdate.getDate())) {
            age--;
        }
        return age;
    };
    getAboutHTML = () => `
    <div class="about-container">
      <div class="about-card">
        <img src="${this.about.image}" 
             alt="${this.about.name}" 
             class="about-image"
             onerror="this.onerror=null;this.src='./asset/img/not-icon.png';">
        <div class="about-info">
          <h2 class="about-name">${this.about.name}</h2>
          <p class="about-role">${this.about.role}</p>
          <p class="about-id"><strong>ID:</strong> ${this.about.id}</p>
          <p class="about-age"><strong>Edad:</strong> ${this.getAge(this.about.birthdate)} años</p>
          <p class="about-desc">${this.about.description}</p>
          <a href="mailto:${this.about.email}" class="about-email">${this.about.email}</a>
        </div>
      </div>
      </div>
  `;
}
