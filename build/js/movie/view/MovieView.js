import Observer from '../../shared/Observer/Observer.js';
import MovieTemplate from '../template/MovieTemplate.js';
export default class MovieView extends Observer {
    parent;
    movieTemplate;
    constructor(parent, MovieModel) {
        super(MovieModel);
        this.parent = parent;
        this.movieTemplate = new MovieTemplate(this.subject.getMovies());
    }
    update = () => {
        this.render();
    };
    initComponent = () => {
        // Si necesitas inicializar algo extra
    };
    render = () => {
        const model = this.subject;
        this.movieTemplate.setMovies(model.getMovies());
        this.parent.innerHTML = '';
        this.parent.innerHTML += this.movieTemplate.getMoviesHTML();
        const pagination = document.createElement('div');
        pagination.classList.add('pagination');
        const prevContainer = document.createElement('div');
        const prevBtn = document.createElement('button');
        prevBtn.textContent = '🡠';
        prevBtn.addEventListener('click', () => model.prevPage());
        prevContainer.appendChild(prevBtn);
        const pageInfo = document.createElement('div');
        pageInfo.classList.add('page');
        pageInfo.textContent = `${model.getCurrentPage()} / ${model.getTotalPages()}`;
        const nextContainer = document.createElement('div');
        const nextBtn = document.createElement('button');
        nextBtn.textContent = '🡢';
        nextBtn.addEventListener('click', () => model.nextPage());
        nextContainer.appendChild(nextBtn);
        pagination.appendChild(prevContainer);
        pagination.appendChild(pageInfo);
        pagination.appendChild(nextContainer);
        this.parent.appendChild(pagination);
    };
}
