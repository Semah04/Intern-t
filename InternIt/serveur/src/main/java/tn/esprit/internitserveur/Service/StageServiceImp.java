package tn.esprit.internitserveur.Service;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Entity.Stage;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Repository.StageRepository;
import tn.esprit.internitserveur.Repository.UserRepository;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class StageServiceImp implements StageService{

    private StageRepository stageRepository;
    private UserRepository userRepository;

    @Override
    public Stage createStage(Stage stage) {

        return stageRepository.save(stage);
    }

    @Override
    public List<Stage> getAllStages() {
        return stageRepository.findAll();
    }

    @Override
    public Stage findStage(Integer id) {
        return stageRepository.findById(id).orElse(null);
    }

    @Override
    public void deleteStage(Integer id) {
        Stage stage = findStage(id);
        stageRepository.delete(stage);
    }

    @Override
    public Stage updateStage(Stage stage) {

        Stage existingStage = stageRepository.findById(stage.getIdStage()).orElse(null);
        if (existingStage != null) {
            existingStage.setTypeStage(stage.getTypeStage());
            existingStage.setLieu(stage.getLieu());
            existingStage.setNomEntreprise(stage.getNomEntreprise());
            existingStage.setDateDebut(stage.getDateDebut());
            existingStage.setDateFin(stage.getDateFin());
            existingStage.setDuree(stage.getDuree());
            stageRepository.save(existingStage);
        }
        return null;
    }

    @Override
    public Stage GetById(Integer id)
    {
      return stageRepository.findById(id).get();
    }
    @Override
    public Stage addStageAndAssignStageToUser(String email, Stage stage) {
        User user = userRepository.getUserByMail(email);
            stage.setUser(user);
            userRepository.save(user);
            return stageRepository.save(stage);

    }
    @Override
    public List<Stage> getStagesAffectesByEmail(String email) {
        User user = userRepository.getUserByMail(email);
        if (user != null) {
            return new ArrayList<>(user.getStages());
        } else {
            // Gérer le cas où l'utilisateur n'existe pas
            return new ArrayList<>();
        }
    }
}
