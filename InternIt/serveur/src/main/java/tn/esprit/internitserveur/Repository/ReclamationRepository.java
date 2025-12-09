package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.Reclamation;
import tn.esprit.internitserveur.Entity.User;

import java.util.List;

@Repository
public interface ReclamationRepository extends JpaRepository<Reclamation,Integer> {

    Reclamation getReclamationByIdReclamation(Integer idReclamation);

    @Query("SELECT r FROM Reclamation r LEFT JOIN FETCH r.reponse WHERE r.idReclamation = :id")
    Reclamation findByIdWithReponse(@Param("id") Integer id);

    @Query("SELECT r FROM Reclamation r LEFT JOIN FETCH r.reponse LEFT JOIN FETCH r.user WHERE r.idReclamation = :id")
    Reclamation findByIdWithReponseAndUser(@Param("id") Integer id);

    @Query("SELECT r FROM Reclamation r WHERE r.user.email = :username")
    List<Reclamation> findByUsername(@Param("username") String username);

    @Query("SELECT r.tag, COUNT(r) FROM Reclamation r GROUP BY r.tag")
    List<Object[]> countByTag();

    List<Reclamation> findAllByReponseIsNotNull();

    Long countByReponseIsNotNull();

}
