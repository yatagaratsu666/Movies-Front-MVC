import Subject from "../../../shared/Observer/Subject.js";
import Movie from "../../../movie/types/Movie.js";

export default class CreateModel extends Subject<Movie> {
  private movie: Movie | null = null;

  constructor() {
    super();
  }

  readonly setMovie = (movie: Movie): void => {
    this.movie = movie;
    this.notifyAllObservers();
  };

  readonly getMovie = (): Movie | null => this.movie;

  readonly initComponent = (): void => {};
}
