package tn.esprit.internitserveur.Controller;

import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Entity.Evaluation;
import tn.esprit.internitserveur.Entity.Journal;
import tn.esprit.internitserveur.Service.EvaluationService;
import tn.esprit.internitserveur.Service.JournalService;

import java.util.List;
@AllArgsConstructor
@RestController
@RequestMapping("/api/evaluation")
public class EvaluationController {
    @Autowired
    EvaluationService evaluationService;

    @PostMapping("/add")//http://localhost:8090/api/evaluation/add
    public ResponseEntity<Evaluation> addEvaluation(@RequestBody Evaluation evaluation){
        Evaluation newEvaluation = evaluationService.addEvaluation(evaluation);
        return new ResponseEntity<>(newEvaluation, HttpStatus.CREATED);
    }

    @GetMapping("/all") //http://localhost:8090/api/evaluation/all
    public ResponseEntity<List<Evaluation>> getAllEvaluation(){
        List<Evaluation> evaluations = evaluationService.retrieveAllEvaluation();
        return new ResponseEntity<>(evaluations, HttpStatus.OK);
    }

    @PutMapping("/update")//http://localhost:8090/api/evaluation/update
    public ResponseEntity<Evaluation> updateEvaluation(@RequestBody Evaluation evaluation){
        Evaluation updatedEvaluation = evaluationService.updateEvaluation(evaluation);
        return new ResponseEntity<>(updatedEvaluation, HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}") //http://localhost:8090/api/evaluation/delete/
    public ResponseEntity<Void> deleteEvaluation(@PathVariable("id") Integer id){
        evaluationService.removeEvaluation(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
