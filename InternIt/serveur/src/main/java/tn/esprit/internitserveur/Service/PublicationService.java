package tn.esprit.internitserveur.Service;

import tn.esprit.internitserveur.Entity.Publication;

import java.util.List;

public interface PublicationService {
    List<Publication> retreivePublications();
    Publication addPublication (Publication publication);
    Publication updatePublication (Publication  publication);
    void deletePublication (Integer idPublication);
    Publication retreivePublication (Integer idPublication);
}
