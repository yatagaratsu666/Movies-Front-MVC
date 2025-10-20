import Subject from "../../shared/Observer/Subject.js";
import About from "../types/About.js";
import AboutView from "../view/AboutView.js";

export default class AboutModel extends Subject<AboutView> {
  private aboutInfo: About;

  constructor() {
    super();
    this.aboutInfo = {
      image:
        "https://i.pinimg.com/1200x/74/82/1a/74821ae5097fa6b53f0ec88f88aa5d10.jpg",
      name: "Brenda Luz Salcedo Hernández",
      id: "000525650",
      role: "Estudiante",
      description: "Estudiante de la UPB y mikulover certificada UwU",
      email: "brenda.salcedo.2023@upb.edu.co",
      birthdate: new Date(2005, 11, 5),
    };
  }

  readonly getAboutInfo = (): About => this.aboutInfo;

  readonly fetchAboutInfo = async (): Promise<About> => {
    return this.aboutInfo;
  };

  readonly initComponent = async (): Promise<void> => {
    this.aboutInfo = await this.fetchAboutInfo();
    this.notifyAllObservers();
  };
}
