package tn.esprit.internitserveur.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Entity.Commentaire;
import tn.esprit.internitserveur.Entity.Post;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Repository.UserRepository;
import tn.esprit.internitserveur.Service.PostService;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/post")
public class PostController {
    private final PostService postService;

    private final UserRepository userRepository;

    @Autowired
    public PostController(PostService postService, UserRepository userRepository) {
        this.postService = postService;
        this.userRepository = userRepository;
    }
    @GetMapping("/all")
    public ResponseEntity<List<Post>> getAllPosts() {
        List<Post> posts = postService.getAllPosts();
        return new ResponseEntity<>(posts, HttpStatus.OK);
    }

    @GetMapping("/allApproved")
    public ResponseEntity<List<Post>> getAllApprovedPosts() {
        List<Post> posts = postService.getAllApprovedPosts();
        return new ResponseEntity<>(posts, HttpStatus.OK);
    }

    @PatchMapping("/approve/{id}")
    public ResponseEntity<String> approvePost(@PathVariable("id") Integer id){
        return this.postService.approvePost(id);
    }
    @PostMapping("/add")
    public ResponseEntity<Post> addPost(@RequestBody Post post, @RequestParam("userId") Integer userId) {
        /*Post savedPost = postService.save(post);
        return new ResponseEntity<>(savedPost, HttpStatus.CREATED);*/


        Optional<User> optionalUser = userRepository.findById(userId);

        if (optionalUser.isPresent()) {
            User user = optionalUser.get();
            post.setUser(user); // Associer le user au post
            Post savedPost = postService.save(post);
            return new ResponseEntity<>(savedPost, HttpStatus.CREATED);
        } else {
            // Gérer le cas où le post n'est pas trouvé
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
    @PutMapping("/update/{postId}")
    public ResponseEntity<Post> updatePost(@PathVariable Integer postId, @RequestBody Post post) {
        Post updatedPost = postService.update(postId, post);
        if (updatedPost != null) {
            return new ResponseEntity<>(updatedPost, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
    @DeleteMapping("/delete/{postId}")
    public ResponseEntity<?> deletePost(@PathVariable Integer postId) {
        postService.delete(postId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

}
