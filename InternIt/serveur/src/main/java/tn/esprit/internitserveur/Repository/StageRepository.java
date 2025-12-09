package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.Stage;

import java.util.List;

@Repository
public interface StageRepository extends JpaRepository<Stage,Integer> {

}
