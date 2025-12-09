package tn.esprit.internitserveur.Service;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Entity.Postulation;
import tn.esprit.internitserveur.Entity.Publication;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Repository.PostulationRepository;
import tn.esprit.internitserveur.Repository.PublicationRepository;
import tn.esprit.internitserveur.Repository.UserRepository;

import java.util.HashSet;

@AllArgsConstructor
@Service
public class PostulationServiceImp implements PostulationService {

    private final PostulationRepository postulationRepository;
    private final UserRepository userRepository;
    private final PublicationRepository publicationRepository;
    @Transactional
    @Override
    public Postulation addPost(Postulation postulation,Integer idoffre) {
        User user = userRepository.findById(1).orElseThrow(null);
        Publication pub = publicationRepository.findById(idoffre).orElseThrow(null);
        postulation.setUser(user);
        postulation = postulationRepository.save(postulation);
        if(pub.getPostulations()==null)
            pub.setPostulations(new HashSet<>());
        pub.getPostulations().add(postulation);
        return postulation;
    }
}
