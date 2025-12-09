package tn.esprit.internitserveur.Service;

import tn.esprit.internitserveur.Entity.Commentaire;

import java.util.List;

public interface CommentaireService {
    Commentaire save(Commentaire commentaire);
    List<Commentaire> getAllCommentaires();
    Commentaire update(Integer commentaireId, Commentaire commentaire);
    void delete(Integer commentaireId);
}
