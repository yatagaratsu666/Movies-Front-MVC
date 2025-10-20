import CreateModel from "../model/CreateModel.js";
import CreateView from "../view/CreateView.js";
import Movie from "../../../movie/types/Movie.js";

export default class CreateController {
  constructor(
    private readonly model: CreateModel,
    private readonly view: CreateView
  ) {}

  readonly initComponent = (): void => {
    this.model.initComponent();
    this.view.render();
    this.setupFormSubmit();
  };

  private readonly setupFormSubmit = (): void => {
    const form = this.view.getForm();
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const movie: Movie = {
        price: Number((document.getElementById("price") as HTMLInputElement).value),
        title: (document.getElementById("title") as HTMLInputElement).value,
        year: Number((document.getElementById("year") as HTMLInputElement).value),
        score: Number((document.getElementById("score") as HTMLInputElement).value),
        cast: (document.getElementById("cast") as HTMLInputElement).value.split(",").map(c => c.trim()),
        genres: (document.getElementById("genres") as HTMLInputElement).value.split(",").map(g => g.trim()),
        extract: (document.getElementById("extract") as HTMLInputElement).value,
        thumbnail: (document.getElementById("thumbnail") as HTMLInputElement).value,
      };

      this.model.setMovie(movie);
      form.reset();
    });
  };
}
