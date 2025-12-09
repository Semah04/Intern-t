package tn.esprit.internitserveur.Controller;

import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Entity.Stage;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Service.StageService;


import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/api/stage")
public class StageController {
    @Autowired
    private StageService stageService;


    @PostMapping("/create")
    public Stage ajouterStage(@RequestBody Stage stage) {
        return stageService.createStage(stage);
    }
    @GetMapping("/GetAll")
    public List<Stage> getAllStage()
    {
        return  stageService.getAllStages();
    }

    @DeleteMapping("/delete/{id-stage}")
    @ResponseBody
    public void deletestage(@PathVariable ("id-stage") Integer idStage) {
        stageService.deleteStage(idStage);
    }

    @PutMapping("/update")
    public Stage updateStage(@RequestBody Stage stage)
    {
        return stageService.updateStage(stage);
    }
    @GetMapping("/findById/{id}")
    public Stage getStageById(@PathVariable("id") Integer id){
        return stageService.GetById(id);
    }
    @PostMapping("/addStageAndAssignOffreToUser/{idUser}" )
    public Stage addOffreAndAssignOffreToUser (@RequestBody Stage offre , @PathVariable String idUser) {
        return stageService.addStageAndAssignStageToUser(idUser , offre);
    }
    @GetMapping("/listaffecter/{email}")
    public ResponseEntity<List<Stage>> getStagesAffectesByEmail(@PathVariable String email) {
        List<Stage> stages =stageService.getStagesAffectesByEmail(email);
        return ResponseEntity.ok(stages);
    }

}
