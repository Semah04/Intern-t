import { Journal } from "./journal.model";
import { Rapport } from "./rapport.model";

export class Evaluation {
    idEvaluation: number;
    motivation: TypeEvaluation;
    espritInitiative: TypeEvaluation;
    evolution: TypeEvaluation;
    responsabilite: TypeEvaluation;
    capaciteTravail: TypeEvaluation;
    adaptation: TypeEvaluation;
    communication: TypeEvaluation;
    expression: TypeEvaluation;
    volonteProgression: TypeEvaluation;
    remarque: TypeEvaluation;
    interetAtivite: TypeEvaluation;
    attentivite: TypeEvaluation;
    capabilite: TypeEvaluation;
    realisationTravail: TypeEvaluation;
    signature: string;
    remarqueEncadrant: string;
    avisFinal: AvisFinal;
    moyenne: number;
    rapport: Rapport | null;
    journal: Journal | null;

    constructor(idEvaluation: number, motivation: TypeEvaluation, espritInitiative: TypeEvaluation, evolution: TypeEvaluation, responsabilite: TypeEvaluation, capaciteTravail: TypeEvaluation, adaptation: TypeEvaluation, communication: TypeEvaluation, expression: TypeEvaluation, volonteProgression: TypeEvaluation, remarque: TypeEvaluation, interetAtivite: TypeEvaluation, attentivite: TypeEvaluation, capabilite: TypeEvaluation, realisationTravail: TypeEvaluation, signature: string, remarqueEncadrant: string, avisFinal: AvisFinal, moyenne: number, rapport: Rapport | null, journal: Journal | null) {
        this.idEvaluation = idEvaluation;
        this.motivation = motivation;
        this.espritInitiative = espritInitiative;
        this.evolution = evolution;
        this.responsabilite = responsabilite;
        this.capaciteTravail = capaciteTravail;
        this.adaptation = adaptation;
        this.communication = communication;
        this.expression = expression;
        this.volonteProgression = volonteProgression;
        this.remarque = remarque;
        this.interetAtivite = interetAtivite;
        this.attentivite = attentivite;
        this.capabilite = capabilite;
        this.realisationTravail = realisationTravail;
        this.signature = signature;
        this.remarqueEncadrant = remarqueEncadrant;
        this.avisFinal = avisFinal;
        this.moyenne = moyenne;
        this.rapport = rapport || null;
        this.journal = journal || null;
    }
}
export enum AvisFinal {
    StageConcluant = 'StageConcluant',
    StageNonConcluant = 'StageNonConcluant'
  }
  export enum TypeEvaluation {
    Excellent = 'Excellent',
    Tres_bon = 'Tres_bon',
    Satisfaisant = 'Satisfaisant',
    Insatisfaisant = 'Insatisfaisant'
  }