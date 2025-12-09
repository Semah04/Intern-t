package tn.esprit.internitserveur.Service;

import lombok.AllArgsConstructor;
import tn.esprit.internitserveur.Entity.Journal;
import tn.esprit.internitserveur.Entity.User;

import java.util.List;

public interface JournalService {
    Journal addJournal(Journal journal);
    Journal updateJournal(Journal journal);
    void removeJournal(Integer idJournal);
    List<Journal> retrieveAllJournal();

}
