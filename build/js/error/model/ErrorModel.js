import Subject from "../../shared/Observer/Subject.js";
export default class ErrorModel extends Subject {
    errorInfo;
    constructor() {
        super();
        this.errorInfo = [{
                image: 'https://cdn-icons-png.flaticon.com/512/5219/5219070.png',
                name: 'Upsi',
                description: 'Aprende a escribir bien bro',
                statusCode: 404
            }];
    }
    getErrors = () => this.errorInfo;
    fetchErrors = async () => {
        return this.errorInfo;
    };
    initComponent = async () => {
        this.errorInfo = await this.fetchErrors();
        this.notifyAllObservers();
    };
}
