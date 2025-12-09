package tn.esprit.internitserveur.Service;

import tn.esprit.internitserveur.Entity.Journal;
import tn.esprit.internitserveur.Entity.Rapport;

import java.util.List;

public interface RapportService {
    Rapport addRapport(Rapport rapport);
    Rapport updateRapport(Rapport rapport);
    void removeRapport(Integer idRapport);
    List<Rapport> retrieveAllRapport();
}
