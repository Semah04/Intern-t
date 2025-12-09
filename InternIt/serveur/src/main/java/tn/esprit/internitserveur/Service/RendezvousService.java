package tn.esprit.internitserveur.Service;

import tn.esprit.internitserveur.Entity.Rendezvous;

import java.util.List;

public interface RendezvousService {

    public List<Rendezvous> getAllRendezvousByOrganizer(String username);
    public List<Rendezvous> getAllRendezvous();
    public Rendezvous getRendezvousById(Integer id);
    public Rendezvous addRendezvous (Rendezvous rendezvous);
    public void updateRendezvous(Rendezvous rendezvous, List<String> participants);
    public void deleteRendezvous(Rendezvous rendezvous);

}
