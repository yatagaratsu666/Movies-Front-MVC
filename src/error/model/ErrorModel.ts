import Subject from "../../shared/Observer/Subject.js";
import Error from "../types/Error.js";
import ErrorView from "../view/ErrorView.js";

export default class ErrorModel extends Subject<ErrorView>{
  private errorInfo: Error[]

  constructor(){
    super()
    this.errorInfo = [{
      image: 'https://cdn-icons-png.flaticon.com/512/5219/5219070.png',
      name: 'Upsi',
      description: 'Aprende a escribir bien bro',
      statusCode: 404
    }]
  }

  readonly getErrors = (): Error[] => this.errorInfo

  readonly fetchErrors = async (): Promise<Error[]> => {
    return this.errorInfo
  }

  readonly initComponent = async (): Promise<void> => {
    this.errorInfo = await this.fetchErrors()
    this.notifyAllObservers()
  }
}
