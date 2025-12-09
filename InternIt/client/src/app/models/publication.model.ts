import { Postulation } from "./postulation.model";

export class Publication {
    idPublication: number;
    titrePublication: string;
    descriptionPublication: string;
    nbrPlace: number;
    Datefin: Date;
    status: Status;
    datecreation: Date; 
    entreprise: string;
    typeoffre: string;
    postulations: Postulation[];

    constructor(idPublication: number, titrePublication: string, descriptionPublication: string, nbrPlace: number, Datefin: Date, status: Status, datecreation: Date, entreprise: string, typeoffre: string, postulations: Postulation[]) {
        this.idPublication = idPublication;
        this.titrePublication = titrePublication;
        this.descriptionPublication = descriptionPublication;
        this.nbrPlace = nbrPlace;
        this.Datefin = Datefin;
        this.status = status;
        this.datecreation = datecreation;
        this.entreprise = entreprise;
        this.typeoffre = typeoffre;
        this.postulations = postulations;
    }
}

export enum Status {
    Disponible = 'Disponible',
    Expiree = 'Expiree'
}



  