package tn.esprit.internitserveur.Controller;

import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Entity.Journal;
import tn.esprit.internitserveur.Entity.Rapport;
import tn.esprit.internitserveur.Service.JournalService;
import tn.esprit.internitserveur.Service.RapportService;

import java.util.List;
@AllArgsConstructor
@RestController
@RequestMapping("/api/rapport")
public class RapportController {
    @Autowired
   RapportService rapportService;
    @PostMapping("/add")//http://localhost:8090/api/rapport/add
    public ResponseEntity<Rapport> addRapport(@RequestBody Rapport rapport){
        Rapport newRapport = rapportService.addRapport(rapport);
        return new ResponseEntity<>(newRapport, HttpStatus.CREATED);
    }

    @GetMapping("/all") //http://localhost:8090/api/rapport/all
    public ResponseEntity<List<Rapport>> getAllRapport(){
        List<Rapport> rapports = rapportService.retrieveAllRapport();
        return new ResponseEntity<>(rapports, HttpStatus.OK);
    }

    @PutMapping("/update")//http://localhost:8090/api/rapport/update
    public ResponseEntity<Rapport> updateRapport(@RequestBody Rapport rapport){
        Rapport updatedRapport = rapportService.updateRapport(rapport);
        return new ResponseEntity<>(updatedRapport, HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}") //http://localhost:8090/api/rapport/delete/
    public ResponseEntity<Void> deleteRapport(@PathVariable("id") Integer id){
        rapportService.removeRapport(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
