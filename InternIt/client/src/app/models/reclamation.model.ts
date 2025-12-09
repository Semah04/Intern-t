import { Reponse } from "./reponse.model";
import { User } from "./user.model";

export class Reclamation {
    idReclamation: number;
    titreReclamation: string;
    contenuReclamation: string;
    dateReclamation: Date;
    attachement: string;
    tag: string;
    user: User;
    reponse: Reponse;

    constructor(idReclamation: number, titreReclamation: string, contenuReclamation: string, dateReclamation: Date, attachement: string, tag: string, user: User, reponse: Reponse) {
        this.idReclamation = idReclamation;
        this.titreReclamation = titreReclamation;
        this.contenuReclamation = contenuReclamation;
        this.dateReclamation = dateReclamation;
        this.attachement = attachement;
        this.tag = tag;
        this.user = user;
        this.reponse = reponse;
    }
}