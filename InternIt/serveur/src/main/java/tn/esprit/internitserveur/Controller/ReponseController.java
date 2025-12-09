package tn.esprit.internitserveur.Controller;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Dto.ReponseRequest;
import tn.esprit.internitserveur.Entity.Reclamation;
import tn.esprit.internitserveur.Entity.Reponse;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Service.ReclamationService;
import tn.esprit.internitserveur.Service.ReponseService;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/api/reponses")
public class ReponseController {

    ReponseService reponseService;
    ReclamationService reclamationService;

    @GetMapping("/all") //http://localhost:8090/api/reponses/all
    public ResponseEntity<List<Reponse>> getAllReponses(){
        List<Reponse> reponses = reponseService.retrieveAllReponses();
        return new ResponseEntity<>(reponses, HttpStatus.OK);
    }

    @GetMapping("/{id}") //http://localhost:8090/api/reponses/
    public ResponseEntity<Reponse> getReponseById(@PathVariable("id") Integer idReponse){
        Reponse reponse = reponseService.getReponse(idReponse);
        return new ResponseEntity<>(reponse, HttpStatus.OK);
    }

    @PostMapping("/add")//http://localhost:8090/api/reponses/add
    public ResponseEntity<Reponse> addReponse(@RequestBody Reponse reponse){
        Reponse newReponse = reponseService.addReponse(reponse);
        return new ResponseEntity<>(newReponse, HttpStatus.CREATED);
    }

    @PutMapping("/update/{idReponse}")
    public Reponse updateReponse(@PathVariable Integer idReponse, @RequestBody Reponse reponse) {
        return reponseService.updateReponse(idReponse, reponse);
    }

    @DeleteMapping("/delete/{id}") //http://localhost:8090/api/reponses/delete/
    public ResponseEntity<Void> deleteReponse(@PathVariable("id") Integer idReponse){
        reponseService.removeReponse(idReponse);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @PostMapping("/addRepAndAffectToReclamation/{idReclamation}")
    public ResponseEntity<Reponse> addRepAndAffectToReclamation(@PathVariable Integer idReclamation, @RequestBody Reponse requestReponse) {
        try {

            // Retrieve the associated reclamation
            Reclamation reclamation = reclamationService.getReclamation(idReclamation);

            if (reclamation == null) {
                return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
            }

            // Create the response entity
            Reponse reponse = new Reponse();
            reponse.setContenuReponse(requestReponse.getContenuReponse());
            // Set other properties of the response

            // Associate the response with the reclamation
            reponse.setReclamation(reclamation);

            // Save the response entity
            Reponse savedReponse = reponseService.addReponse(reponse);
//            Reponse savedReponse = reponseService.addRepAndAffectToReclamation(reponse, idReclamation);
//            Reponse savedReponse = reponseService.addRepAndAffectToReclamation(reponse.getIdReponse(), idReclamation);

            return new ResponseEntity<>(savedReponse, HttpStatus.CREATED);

        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PostMapping("/createReponseAndAssociateWithReclamation/{idReclamation}")
    public ResponseEntity<Reponse> createReponseAndAssociateWithReclamation(
            @PathVariable("idReclamation") Integer idReclamation,
            @RequestBody ReponseRequest request) {
        Reponse createdReponse = reponseService.createReponseAndAssociateWithReclamation(idReclamation, request.getContenuReponse());
        return ResponseEntity.ok().body(createdReponse);
    }

//    @GetMapping("/getReponseByRecl/{idReclamation}") //http://localhost:8090/api/reponses/getReponseByRecl/{id}
//    public ResponseEntity<Reponse> getReponse(@PathVariable("email") String email){
//        User user = userService.getUserByEmail(email);
//        return new ResponseEntity<>(user, HttpStatus.OK);
//    }

}
