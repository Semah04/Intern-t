package tn.esprit.internitserveur.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.internitserveur.Entity.Post;

import java.util.List;

@Repository
public interface PostRepository extends JpaRepository <Post,Integer>{
    List<Post> getPostsByApproved(Boolean approved);
}
