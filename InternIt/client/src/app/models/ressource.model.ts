import { Stage } from './stage.model';

export abstract class Ressource {
    idRessource: string;
    file: string;
    stage: Stage;

    constructor(idRessource: string, file: string, stage: Stage) {
        this.idRessource = idRessource;
        this.file = file;
        this.stage = stage;
    }
}