package tn.esprit.internitserveur.Service;

import org.springframework.http.ResponseEntity;
import tn.esprit.internitserveur.Entity.Post;

import java.util.List;

public interface PostService {
    Post save(Post post);
    Post update(Integer postId, Post post);
    List<Post> getAllPosts();
    void delete(Integer postId);
    ResponseEntity<String> approvePost(Integer postId);

    List<Post> getAllApprovedPosts();

}
