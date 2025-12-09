package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.Publication;
@Repository
public interface PublicationRepository extends JpaRepository<Publication,Integer> {
}
