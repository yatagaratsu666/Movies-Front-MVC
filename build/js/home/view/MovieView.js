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
        // Limpiar contenido actual
        this.parent.innerHTML = '';
        // Renderizar las películas
        this.parent.innerHTML += this.movieTemplate.getMoviesHTML();
        // Crear contenedor de paginación
        const pagination = document.createElement('div');
        pagination.classList.add('pagination');
        // Botón Anterior ←
        const prevContainer = document.createElement('div');
        const prevBtn = document.createElement('button');
        prevBtn.textContent = '🡠';
        prevBtn.addEventListener('click', () => model.prevPage());
        prevContainer.appendChild(prevBtn);
        // Página actual X / Y
        const pageInfo = document.createElement('div');
        pageInfo.classList.add('page');
        pageInfo.textContent = `${model.getCurrentPage()} / ${model.getTotalPages()}`;
        // Botón Siguiente →
        const nextContainer = document.createElement('div');
        const nextBtn = document.createElement('button');
        nextBtn.textContent = '🡢';
        nextBtn.addEventListener('click', () => model.nextPage());
        nextContainer.appendChild(nextBtn);
        // Agregar elementos al contenedor de paginación
        pagination.appendChild(prevContainer);
        pagination.appendChild(pageInfo);
        pagination.appendChild(nextContainer);
        // Agregar la paginación al DOM
        this.parent.appendChild(pagination);
    };
}
