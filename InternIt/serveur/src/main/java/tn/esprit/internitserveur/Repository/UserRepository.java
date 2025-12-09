package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.User;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User,Integer> {
    @Query("select  u from User u where u.email=:email")
    User  getUserByMail(@Param("email") String email);


    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);


}
