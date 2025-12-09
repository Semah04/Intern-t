package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.Journal;
@Repository
public interface JournalRepository extends JpaRepository<Journal,Integer> {
}
