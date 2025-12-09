package tn.esprit.internitserveur.Service;

import org.springframework.boot.autoconfigure.security.oauth2.resource.OAuth2ResourceServerProperties;
import tn.esprit.internitserveur.Entity.Stage;

import java.util.List;

public interface StageService {




    Stage createStage(Stage stage);

    List<Stage> getAllStages();

    Stage findStage(Integer id);

    void deleteStage(Integer id);



    Stage updateStage(Stage stage);

    Stage GetById(Integer id);

    Stage addStageAndAssignStageToUser(String email, Stage stage);

    List<Stage> getStagesAffectesByEmail(String email);
}
