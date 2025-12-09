package tn.esprit.internitserveur.Controller;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Entity.Evenement;
import tn.esprit.internitserveur.Service.EvenementService;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/api/evenement")
public class EvenementController {

    private EvenementService evenementService;

    @GetMapping("event")
    public List<Evenement> retrieveEvenements() {
        return evenementService.retrieveEvenements();
    }

    @PostMapping("add")
    public Evenement addEvenement(@RequestBody Evenement evenement) {
        return evenementService.addEvenement(evenement);
    }

    @PutMapping("modif")
    public Evenement updateEvenement(@RequestBody Evenement evenement) {
        return evenementService.updateEvenement(evenement);
    }

    @GetMapping("{idEvenement}")
    public Evenement retrieveEvenement(@PathVariable Integer idEvenement) {
        return evenementService.retrieveEvenement(idEvenement);
    }

    @DeleteMapping("{idEvenement}")
    public void removeEvenement(@PathVariable Integer idEvenement) {
        evenementService.deleteEvenement(idEvenement);
    }
}
