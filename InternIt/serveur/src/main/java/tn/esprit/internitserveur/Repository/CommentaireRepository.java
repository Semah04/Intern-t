package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.Commentaire;
@Repository
public interface CommentaireRepository extends JpaRepository<Commentaire,Integer> {
}
