import Observer from '../../shared/Observer/Observer.js'
import MovieModel from '../model/MovieModel.js'
import MovieTemplate from '../template/MovieTemplate.js'

export default class MovieView extends Observer<MovieModel> {
  private readonly movieTemplate: MovieTemplate

  constructor(private readonly parent: HTMLElement, MovieModel: MovieModel) {
    super(MovieModel)
    this.movieTemplate = new MovieTemplate(
      (this.subject as MovieModel).getMovies()
    )
  }

  override readonly update = () => {
    this.render()
  }

  readonly initComponent = () => {
    // Si necesitas inicializar algo extra
  }

  readonly render = () => {
    const model = this.subject as MovieModel
    this.movieTemplate.setMovies(model.getMovies())

    this.parent.innerHTML = ''

    this.parent.innerHTML += this.movieTemplate.getMoviesHTML()

    const pagination = document.createElement('div')
    pagination.classList.add('pagination')

    const prevContainer = document.createElement('div')
    const prevBtn = document.createElement('button')
    prevBtn.textContent = '🡠'
    prevBtn.addEventListener('click', () => model.prevPage())
    prevContainer.appendChild(prevBtn)

    const pageInfo = document.createElement('div')
    pageInfo.classList.add('page')
    pageInfo.textContent = `${model.getCurrentPage()} / ${model.getTotalPages()}`

    const nextContainer = document.createElement('div')
    const nextBtn = document.createElement('button')
    nextBtn.textContent = '🡢'
    nextBtn.addEventListener('click', () => model.nextPage())
    nextContainer.appendChild(nextBtn)

    pagination.appendChild(prevContainer)
    pagination.appendChild(pageInfo)
    pagination.appendChild(nextContainer)

    this.parent.appendChild(pagination)
  }
}
