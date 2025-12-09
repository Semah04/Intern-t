package tn.esprit.internitserveur.Service;

import lombok.AllArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Entity.Journal;
import tn.esprit.internitserveur.Repository.JournalRepository;
import tn.esprit.internitserveur.Repository.UserRepository;

import java.time.LocalDate;
import java.util.List;
@AllArgsConstructor
@Service
public class JournalServiceImp implements JournalService{
    JournalRepository journalRepository;
    @Override
    public Journal addJournal(Journal journal) {
        return journalRepository.save(journal);
    }

    @Override
    public Journal updateJournal(Journal journal) {
        return journalRepository.save(journal);
    }

    @Override
    public void removeJournal(Integer idJournal) {
        journalRepository.deleteById(idJournal);

    }

    @Override
    public List<Journal> retrieveAllJournal() {
        return journalRepository.findAll();
    }

    @Scheduled(cron = "0 0 9 * * ?")
    public void sendJournalReminders() {
        System.out.println("Don't forget to fill out your journal today!");
    }


    @Scheduled(cron = "0 0 5 * * ?")
    public void journalAvancement() {
        System.out.println("votre avancement pour aujourd'hui est : ");
    }





}
