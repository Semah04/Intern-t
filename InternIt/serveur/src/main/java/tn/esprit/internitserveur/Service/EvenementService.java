package tn.esprit.internitserveur.Service;

import tn.esprit.internitserveur.Entity.Evenement;

import java.util.List;

public interface EvenementService {
    List<Evenement> retrieveEvenements();
    Evenement addEvenement(Evenement evenement);
    Evenement updateEvenement(Evenement evenement);
    void deleteEvenement(Integer idEvenement);
    Evenement retrieveEvenement(Integer idEvenement);
}
