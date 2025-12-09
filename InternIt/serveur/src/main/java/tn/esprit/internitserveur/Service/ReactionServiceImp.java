package tn.esprit.internitserveur.Service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Dto.ReactionDto;
import tn.esprit.internitserveur.Entity.Post;
import tn.esprit.internitserveur.Entity.Reaction;
import tn.esprit.internitserveur.Repository.PostRepository;
import tn.esprit.internitserveur.Repository.ReactionRepo;
import tn.esprit.internitserveur.Repository.UserRepository;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ReactionServiceImp implements ReactionService{
    @Autowired
   private final ReactionRepo reactionRepo;
    @Autowired
    private final PostRepository postRepository;
    @Autowired
    private final UserRepository userRepository;
    @Override
    public ResponseEntity<?> react(ReactionDto reaction) {
        System.out.println("react methode from the server");
        Reaction r = Reaction.builder()
                .user(this.userRepository.findById(reaction.getIdUser()).get())
                .post(this.postRepository.findById(reaction.getIdPost()).get())
                .type(reaction.getType())
                .build();
        //System.out.println(r.toString());
    Reaction rea = this.reactionRepo.save(r);
    return  ResponseEntity.status(201).body(rea);
    }

    @Override
    public ResponseEntity<?> getAllPostReactions(Integer idPost) {
        Optional<Post> post = this.postRepository.findById(idPost);
        if (post.isPresent())
        return  ResponseEntity.ok(this.reactionRepo.getAllReactionByPost( post.get()));
        else  return ResponseEntity.notFound().build();
    }

    @Override
    public ResponseEntity<?> unreact(ReactionDto reaction) {
        List<Reaction> reactions =  findReactionsByPostIdAndUserId(reaction.getIdPost(), reaction.getIdUser());

            if (!reactions.isEmpty()) {
                Reaction existingReaction = reactions.get(0);
                this.reactionRepo.delete(existingReaction);
                return ResponseEntity.ok().build(); // Retourner une réponse 200 OK
            } else {
                return ResponseEntity.notFound().build(); // Retourner une réponse 404 Not Found
            }
        }

    public List<Reaction> findReactionsByPostIdAndUserId(Integer postId, Integer userId) {
        return reactionRepo.findByPostIdAndUserId(postId, userId);
    }
}
