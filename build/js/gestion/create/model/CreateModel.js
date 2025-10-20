import Subject from "../../../shared/Observer/Subject.js";
export default class CreateModel extends Subject {
    movie = null;
    constructor() {
        super();
    }
    setMovie = (movie) => {
        this.movie = movie;
        this.notifyAllObservers();
    };
    getMovie = () => this.movie;
    initComponent = () => { };
}
