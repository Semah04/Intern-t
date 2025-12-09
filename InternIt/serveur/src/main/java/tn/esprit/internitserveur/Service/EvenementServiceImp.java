package tn.esprit.internitserveur.Service;

import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Entity.Evenement;
import tn.esprit.internitserveur.Repository.EvenementRepository;

import java.time.LocalDateTime;
import java.util.List;

@AllArgsConstructor
@Service
public class EvenementServiceImp implements EvenementService{
    @Autowired
    private EvenementRepository evenementRepository;

    @Override
    public List<Evenement> retrieveEvenements() {
        return evenementRepository.findAll();
    }

    @Override
    public Evenement addEvenement(Evenement evenement) {
        evenement.setDatecreation(LocalDateTime.now());
        return evenementRepository.save(evenement);
    }

    @Override
    public Evenement updateEvenement(Evenement evenement) {
        return evenementRepository.save(evenement);
    }

    @Override
    public void deleteEvenement(Integer idEvenement) {
        evenementRepository.deleteById(idEvenement);
    }

    @Override
    public Evenement retrieveEvenement(Integer idEvenement) {
        return evenementRepository.findById(idEvenement)
                .orElseThrow(() -> new IllegalArgumentException("No Evenement Found with this id"));
    }
}
