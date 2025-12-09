import { Evaluation } from "./evaluation.model";

export class Rapport {
    idRapport: number;
    contenuRapport: string;
    evaluation: Evaluation;

    constructor(idRapport: number, contenuRapport: string, evaluation: Evaluation) {
        this.idRapport = idRapport;
        this.contenuRapport = contenuRapport;
        this.evaluation = evaluation;
    }
}