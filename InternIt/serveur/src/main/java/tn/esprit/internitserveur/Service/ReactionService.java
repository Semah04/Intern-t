package tn.esprit.internitserveur.Service;

import org.springframework.http.ResponseEntity;
import tn.esprit.internitserveur.Dto.ReactionDto;
import tn.esprit.internitserveur.Entity.Reaction;
import tn.esprit.internitserveur.Entity.ReactionType;

public interface ReactionService {
    ResponseEntity<?> react(ReactionDto reaction);
    ResponseEntity<?> getAllPostReactions(Integer idPost);
    ResponseEntity<?> unreact(ReactionDto reaction);
}
