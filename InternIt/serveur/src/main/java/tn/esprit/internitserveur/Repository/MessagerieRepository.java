package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.esprit.internitserveur.Entity.Messagerie;

public interface MessagerieRepository extends JpaRepository<Messagerie,Integer> {
}
