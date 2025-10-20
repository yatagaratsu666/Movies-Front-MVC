import SearchModel from '../model/SearchModel.js'
import SearchView from '../view/MovieView.js'
import MovieModel from '../../movie/model/MovieModel.js'

export default class SearchController {
  private readonly model: SearchModel
  private view!: SearchView

  constructor(container?: HTMLElement, movieModel?: MovieModel) {
    this.model = new SearchModel()

    const targetContainer = container || document.querySelector('#search-container') as HTMLElement | null

    if (targetContainer) {
      this.view = new SearchView(this.model, targetContainer)
    }

    if (movieModel) {
      this.model.attach({
        update: () => {
          const q = this.model.getQuery()
          movieModel.filterMovies(q)
        },
      } as any)
    }
  }

  readonly initComponent = (): void => {
    if (!this.view) {
      const container = document.querySelector('#search-container') as HTMLElement | null
      if (container) {
        this.view = new SearchView(this.model, container)
      } else {
        return
      }
    }

    const form = document.querySelector('#search') as HTMLFormElement | null
    if (!form) {
      return
    }

    const input = form.querySelector('input') as HTMLInputElement | null
    if (!input) {
      return
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const query = input.value.trim()
      this.model.setQuery(query)
    })
  }

  readonly getModel = (): SearchModel => this.model
}
