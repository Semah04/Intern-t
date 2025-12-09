package tn.esprit.internitserveur.Controller;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Entity.Journal;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Service.JournalService;
import tn.esprit.internitserveur.Service.UserService;

import java.util.List;
@AllArgsConstructor
@RestController
@RequestMapping("/api/journal")
public class JournalController {
    JournalService journalService;

    @PostMapping("/add")//http://localhost:8090/api/journal/add
    public ResponseEntity<Journal> addJournal(@RequestBody Journal journal){
        Journal newJournal = journalService.addJournal(journal);
        return new ResponseEntity<>(newJournal, HttpStatus.CREATED);
    }

    @GetMapping("/all") //http://localhost:8090/api/journal/all
    public ResponseEntity<List<Journal>> getAllJournal(){
        List<Journal> journals = journalService.retrieveAllJournal();
        return new ResponseEntity<>(journals, HttpStatus.OK);
    }

    @PutMapping("/update")//http://localhost:8090/api/journal/update
    public ResponseEntity<Journal> updateJournal(@RequestBody Journal journal){
        Journal updatedUser = journalService.updateJournal(journal);
        return new ResponseEntity<>(updatedUser, HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}") //http://localhost:8090/api/journal/delete/
    public ResponseEntity<Void> deleteUser(@PathVariable("id") Integer id){
        journalService.removeJournal(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }


}
