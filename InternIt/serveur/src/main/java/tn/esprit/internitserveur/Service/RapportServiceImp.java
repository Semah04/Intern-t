package tn.esprit.internitserveur.Service;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Entity.Rapport;
import tn.esprit.internitserveur.Repository.JournalRepository;
import tn.esprit.internitserveur.Repository.RapportRepository;

import java.util.List;
@AllArgsConstructor
@Service
public class RapportServiceImp implements RapportService{
    RapportRepository rapportRepository;
    @Override
    public Rapport addRapport(Rapport rapport) {
        return rapportRepository.save(rapport);
    }

    @Override
    public Rapport updateRapport(Rapport rapport) {
        return rapportRepository.save(rapport);
    }

    @Override
    public void removeRapport(Integer idRapport) {
        rapportRepository.deleteById(idRapport);


    }

    @Override
    public List<Rapport> retrieveAllRapport() {
        return rapportRepository.findAll();
    }
}
