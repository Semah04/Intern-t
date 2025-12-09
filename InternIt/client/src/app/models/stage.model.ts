import { Ressource } from "./ressource.model";
import { User } from "./user.model";

export enum TypeStage {
    StageSocialEtHumaine = 'StageSocialEtHumaine',
    StageImmersionEntreprise = 'StageImmersionEntreprise',
    StageIngenieur = 'StageIngenieur',
    StageOptionnel = 'StageOptionnel'
  }
  
  export enum Duree {
    QuatreSemaines = 'QuatreSemaines',
    SixSemaines = 'SixSemaines',
    HuiteSemaines = 'HuiteSemaines'
  }
  
  export class Stage {
    idStage: number;
    typeStage: TypeStage;
    lieu: string;
    nomEntreprise: string;
    dateDebut: Date;
    dateFin: Date;
    duree: Duree;
    user: User;
    ressources: Ressource[];

    constructor(idStage: number, typeStage: TypeStage, lieu: string, nomEntreprise: string, dateDebut: Date, dateFin: Date, duree: Duree, user: User, ressources: Ressource[]) {
        this.idStage = idStage;
        this.typeStage = typeStage;
        this.lieu = lieu;
        this.nomEntreprise = nomEntreprise;
        this.dateDebut = dateDebut;
        this.dateFin = dateFin;
        this.duree = duree;
        this.user = user;
        this.ressources = ressources;
    }
    
  }