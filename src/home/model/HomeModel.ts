export default class HomeModel {
    
  private welcomeMessage = "";

  readonly initComponent = () => {
    const hour = new Date().getHours();
    if (hour < 12) this.welcomeMessage = "¡Buenos días!";
    else if (hour < 18) this.welcomeMessage = "¡Buenas tardes!";
    else this.welcomeMessage = "¡Buenas noches!";
  };

  readonly getWelcomeMessage = () => this.welcomeMessage;
}
