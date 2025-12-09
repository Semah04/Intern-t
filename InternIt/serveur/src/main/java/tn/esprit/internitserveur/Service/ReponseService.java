package tn.esprit.internitserveur.Service;

import jakarta.persistence.criteria.CriteriaBuilder;
import tn.esprit.internitserveur.Entity.Reponse;
import tn.esprit.internitserveur.Entity.User;

import java.util.List;

public interface ReponseService {

    public List<Reponse> retrieveAllReponses();
    public Reponse getReponse(Integer idReponse);
    public Reponse addReponse (Reponse reponse);
    public Reponse updateReponse(Integer idReponse, Reponse reponse);
    public Reponse removeReponse(Integer idReponse);

    public Reponse addRepAndAffectToReclamation(Integer idReponse, Integer idReclamation);
    public Reponse createReponseAndAssociateWithReclamation(Integer idReclamation, String contenuReponse);

//    User getReponseByRecl(Integer idReclamation);

}
