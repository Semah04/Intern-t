package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import tn.esprit.internitserveur.Entity.Post;
import tn.esprit.internitserveur.Entity.Reaction;

import java.util.List;
import java.util.Optional;

public interface ReactionRepo extends JpaRepository<Reaction, Long> {
    List<Reaction> getAllReactionByPost(Post post);

    @Query("SELECT r FROM Reaction r WHERE r.post.idPost = :postId AND r.user.id = :userId")
    List<Reaction> findByPostIdAndUserId(Integer postId, Integer userId);
}
