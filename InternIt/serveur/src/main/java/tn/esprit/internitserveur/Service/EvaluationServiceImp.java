package tn.esprit.internitserveur.Service;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Entity.Evaluation;
import tn.esprit.internitserveur.Repository.EvaluationRepository;
import tn.esprit.internitserveur.Repository.JournalRepository;
import tn.esprit.internitserveur.Repository.RapportRepository;

import java.util.List;
@AllArgsConstructor
@Service
public class EvaluationServiceImp implements EvaluationService{
   EvaluationRepository evaluationRepository;
    @Override
    public Evaluation addEvaluation(Evaluation evaluation) {
        return evaluationRepository.save(evaluation);
    }

    @Override
    public Evaluation updateEvaluation(Evaluation evaluation) {
        return evaluationRepository.save(evaluation);
    }

    @Override
    public void removeEvaluation(Integer idEvaluation) {
        evaluationRepository.deleteById(idEvaluation);
    }

    @Override
    public List<Evaluation> retrieveAllEvaluation() {
        return null;
    }
}
