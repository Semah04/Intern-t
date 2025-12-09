package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.Reponse;
import tn.esprit.internitserveur.Entity.User;

import java.util.Optional;

@Repository
public interface ReponseRepository extends JpaRepository<Reponse,Integer> {

//    Reponse getReponseByIdReponse(Integer idReponse);
//
//    @Query("SELECT r.reclamation, r FROM Reponse r WHERE r.idReponse = :idReponse")
//    Optional<Object[]> findReclamationAndResponseById(@Param("idReponse") Integer idReponse);

}
