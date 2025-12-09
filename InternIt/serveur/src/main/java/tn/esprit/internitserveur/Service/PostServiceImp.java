package tn.esprit.internitserveur.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Entity.Post;
import tn.esprit.internitserveur.Repository.PostRepository;

import java.util.List;
import java.util.Optional;

@Service
public class PostServiceImp implements PostService{
    private final PostRepository postRepository;

    @Autowired
    public PostServiceImp(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    @Override
    public Post save(Post post) {
        return postRepository.save(post);
    }
    @Override
    public List<Post> getAllPosts() {
        return postRepository.findAll();
    }
    @Override
    public Post update(Integer postId, Post updatedPost) {
        Optional<Post> optionalPost = postRepository.findById(postId);
        if (optionalPost.isPresent()) {
            Post existingPost = optionalPost.get();
            existingPost.setTitrePost(updatedPost.getTitrePost());
            existingPost.setDescriptionPost(updatedPost.getDescriptionPost());
            existingPost.setDatePost(updatedPost.getDatePost());
            existingPost.setImagePost(updatedPost.getImagePost());
            existingPost.setUser(updatedPost.getUser());
            existingPost.setCommentaires(updatedPost.getCommentaires());
            return postRepository.save(existingPost);
        } else {
            return null;
        }
    }
    @Override
    public void delete(Integer postId) {
        postRepository.deleteById(postId);
    }

    @Override
    public ResponseEntity<String> approvePost(Integer postId) {
        Optional<Post> post = this.postRepository.findById(postId);
        if(post.isPresent()){
            Post p = post.get();
            p.setApproved(true);
            this.postRepository.save(p);
            return ResponseEntity.ok("{'test': 'post approved'");
        }else  return ResponseEntity.badRequest().body("post not found");
    }

    @Override
    public List<Post> getAllApprovedPosts() {
        return this.postRepository.getPostsByApproved(true);
    }


}
