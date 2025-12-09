package tn.esprit.internitserveur.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Entity.Commentaire;
import tn.esprit.internitserveur.Entity.Post;
import tn.esprit.internitserveur.Repository.PostRepository;
import tn.esprit.internitserveur.Service.CommentaireService;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/commentaire")
public class CommentaireController {
    private final CommentaireService commentaireService;

    private final PostRepository postRepository;

    @Autowired
    public CommentaireController(CommentaireService commentaireService, PostRepository postRepository) {
        this.commentaireService = commentaireService;
        this.postRepository = postRepository;
    }

    @PostMapping("/add")
    public ResponseEntity<Commentaire> addCommentaire(@RequestBody Commentaire commentaire, @RequestParam("postId") Integer postId) {

        Optional<Post> optionalPost = postRepository.findById(postId);

        if (optionalPost.isPresent()) {
            Post post = optionalPost.get();
            commentaire.setPost(post); // Associer le post au commentaire
            Commentaire savedCommentaire = commentaireService.save(commentaire);
            return new ResponseEntity<>(savedCommentaire, HttpStatus.CREATED);
        } else {
            // Gérer le cas où le post n'est pas trouvé
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/all")
    public ResponseEntity<List<Commentaire>> getAllCommentaires() {
        List<Commentaire> commentaires = commentaireService.getAllCommentaires();
        return new ResponseEntity<>(commentaires, HttpStatus.OK);
    }

    @PutMapping("/update/{commentaireId}")
    public ResponseEntity<Commentaire> updateCommentaire(@PathVariable Integer commentaireId, @RequestBody Commentaire commentaire) {
        Commentaire updatedCommentaire = commentaireService.update(commentaireId, commentaire);
        if (updatedCommentaire != null) {
            return new ResponseEntity<>(updatedCommentaire, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/delete/{commentaireId}")
    public ResponseEntity<?> deleteCommentaire(@PathVariable Integer commentaireId) {
        commentaireService.delete(commentaireId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
