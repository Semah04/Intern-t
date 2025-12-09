package tn.esprit.internitserveur.Service;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Entity.Messagerie;
import tn.esprit.internitserveur.Repository.MessagerieRepository;

@AllArgsConstructor
@Service
public class MessagerieServiceImp implements MessagerieService{
    MessagerieRepository messagerieRepository;
    @Override
    public Messagerie addMessagerie(Messagerie messagerie) {
        return messagerieRepository.save(messagerie);
    }
}
