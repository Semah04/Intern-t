package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.esprit.internitserveur.Entity.Ressource;

public interface RessourceRepository<T extends Ressource> extends JpaRepository<Ressource,Integer> {
}
