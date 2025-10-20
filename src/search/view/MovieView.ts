import SearchModel from "../model/SearchModel.js"

export default class SearchView {
  private readonly form: HTMLFormElement
  private readonly input: HTMLInputElement

  constructor(private readonly model: SearchModel, container: HTMLElement) {
    this.form = container.querySelector('#search') as HTMLFormElement
    this.input = this.form.querySelector('input') as HTMLInputElement

    this.initEvents()
  }

  private initEvents = (): void => {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault()

      const query = this.input.value.trim()
      if (!query) return

      this.model.search(query)
    })
  }
}