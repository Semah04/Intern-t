import { User } from "./user.model";

export class Evenement {
    idEvenement: number;
    titreEvenement: string;
    descriptionEvenement: string;
    nbrPlace: number;
    datefin: Date;
    status: Status;
    datecreation: Date;
    image: string;
    user: User;

    constructor(idEvenement: number, titreEvenement: string, descriptionEvenement: string, nbrPlace: number, datefin: Date, status: Status, datecreation: Date, image: string, user: User) {
        this.idEvenement = idEvenement;
        this.titreEvenement = titreEvenement;
        this.descriptionEvenement = descriptionEvenement;
        this.nbrPlace = nbrPlace;
        this.datefin = datefin;
        this.status = status;
        this.datecreation = datecreation;
        this.image = image;
        this.user = user;
    }
}

export enum Status {
    Disponible = 'Disponible',
    Expiree = 'Expiree'
}

