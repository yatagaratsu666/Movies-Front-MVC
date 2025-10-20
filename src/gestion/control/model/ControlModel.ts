import Element from "../types/element"

export default class ControlModel {
    private readonly options: Element[]

    constructor() {
        this.options = [
            {
                label: "Crud",
                link: "#crud"
            },
            {
                label: "Create",
                link: "#create"
            },
            {
                label: "Update",
                link: "#update"
            },
            {
                label: "Delete",
                link: "#delete"
            }
        ]
    }

    readonly getOptions = (): Element[] => this.options

    readonly initComponent = () => {}
}