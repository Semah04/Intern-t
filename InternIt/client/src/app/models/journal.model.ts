import { Evaluation } from "./evaluation.model";
import { Stage } from "./stage.model";

export class Journal{
    idJournal: number;
    tache: string;
    dateJournal: Date;
    evaluation: Evaluation | null;
    stage: Stage | null;

    constructor(idJournal: number, tache: string, dateJournal: Date, evaluation: Evaluation | null, stage: Stage | null){
        this.idJournal = idJournal;
        this.tache = tache;
        this.dateJournal = dateJournal;
        this.evaluation = evaluation;
        this.stage = stage;
    }
    
}