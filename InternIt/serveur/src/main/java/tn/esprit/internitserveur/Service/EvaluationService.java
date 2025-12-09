package tn.esprit.internitserveur.Service;

import tn.esprit.internitserveur.Entity.Evaluation;
import tn.esprit.internitserveur.Entity.Journal;

import java.util.List;

public interface EvaluationService {
    Evaluation addEvaluation(Evaluation evaluation);
    Evaluation updateEvaluation(Evaluation evaluation);
    void removeEvaluation(Integer idEvaluation);
    List<Evaluation> retrieveAllEvaluation();
}
