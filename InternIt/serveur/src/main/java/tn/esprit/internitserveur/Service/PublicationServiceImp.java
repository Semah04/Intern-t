package tn.esprit.internitserveur.Service;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Entity.Publication;
import tn.esprit.internitserveur.Repository.PublicationRepository;

import java.time.LocalDateTime;
import java.util.List;

@AllArgsConstructor
@Service
public class PublicationServiceImp implements PublicationService{
    private PublicationRepository publicationRepository;
    @Override
    public List<Publication> retreivePublications() {
        return (List<Publication>) publicationRepository.findAll();
    }

    @Override
    public Publication addPublication(Publication publication) {
        publication.setDatecreation(LocalDateTime.now()); // Assigner la date actuelle à datecreation
        return publicationRepository.save(publication);
    }

    @Override
    public Publication updatePublication(Publication publication) {
        return publicationRepository.save(publication);
    }

    @Override
    public void deletePublication(Integer idPublication) {
     publicationRepository.deleteById(idPublication);
    }

    @Override
    public Publication retreivePublication(Integer idPublication) {
        return publicationRepository.findById(idPublication).orElseThrow(() -> new IllegalArgumentException("No Publication Found with this id"));
    }
}
