package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.Evaluation;
@Repository
public interface EvaluationRepository extends JpaRepository<Evaluation,Integer> {
}
