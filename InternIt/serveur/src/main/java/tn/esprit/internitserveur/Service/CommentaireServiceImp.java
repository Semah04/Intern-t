package tn.esprit.internitserveur.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Entity.Commentaire;
import tn.esprit.internitserveur.Repository.CommentaireRepository;

import java.util.List;
import java.util.Optional;

@Service
public class CommentaireServiceImp implements CommentaireService{
    private final CommentaireRepository commentaireRepository;

    @Autowired
    public CommentaireServiceImp(CommentaireRepository commentaireRepository) {
        this.commentaireRepository = commentaireRepository;
    }

    @Override
    public Commentaire save(Commentaire commentaire) {
        return commentaireRepository.save(commentaire);
    }

    @Override
    public List<Commentaire> getAllCommentaires() {
        return commentaireRepository.findAll();
    }

    @Override
    public Commentaire update(Integer commentaireId, Commentaire updatedCommentaire) {
        Optional<Commentaire> optionalCommentaire = commentaireRepository.findById(commentaireId);
        if (optionalCommentaire.isPresent()) {
            Commentaire existingCommentaire = optionalCommentaire.get();
            existingCommentaire.setContenuCommentaire(updatedCommentaire.getContenuCommentaire());
            existingCommentaire.setDateCommentaire(updatedCommentaire.getDateCommentaire());
            existingCommentaire.setPost(updatedCommentaire.getPost());
            return commentaireRepository.save(existingCommentaire);
        } else {
            return null;
        }
    }

    @Override
    public void delete(Integer commentaireId) {
        commentaireRepository.deleteById(commentaireId);
    }
}
