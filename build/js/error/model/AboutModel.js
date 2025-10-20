export default class AboutModel {
    aboutInfo = null;
    initComponent = async () => {
        this.aboutInfo = {
            image: "https://i.pinimg.com/736x/b7/2f/4a/b72f4a0d9f431388532154399bdf6042.jpg",
            name: "Brenda Luz Salcedo Hernández",
            id: "000525650",
            role: "Estudiante",
            description: "Estudiante de la UPB y mikulover certificada UwU",
            email: "brenda.salcedo.2023@upb.edu.co",
            birthdate: new Date(2005, 11, 5)
        };
    };
    getAboutInfo = () => this.aboutInfo;
}
