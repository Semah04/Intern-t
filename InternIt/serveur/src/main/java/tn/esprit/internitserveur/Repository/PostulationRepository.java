package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.Postulation;
@Repository
public interface PostulationRepository extends JpaRepository<Postulation,Integer> {
}
