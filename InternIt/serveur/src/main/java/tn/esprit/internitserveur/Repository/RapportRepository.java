package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.Rapport;
@Repository
public interface RapportRepository extends JpaRepository<Rapport,Integer> {
}
