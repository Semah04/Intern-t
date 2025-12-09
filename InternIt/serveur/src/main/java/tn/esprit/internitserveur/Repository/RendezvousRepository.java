package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.Rendezvous;

import java.util.List;

@Repository
public interface RendezvousRepository extends JpaRepository<Rendezvous,Integer>  {

    @Query("SELECT r FROM Rendezvous r WHERE r.user.email = :username")
    List<Rendezvous> findByUsername(@Param("username") String username);



}
