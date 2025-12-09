import { Reclamation } from "./reclamation.model";

export class Reponse {
    idReponse: number;
    contenuReponse: string;
    dateReponse: Date;
    reclamation: Reclamation;

    constructor(idReponse: number, contenuReponse: string, dateReponse: Date, reclamation: Reclamation) {
        this.idReponse = idReponse;
        this.contenuReponse = contenuReponse;
        this.dateReponse = dateReponse;
        this.reclamation = reclamation;
    }
}