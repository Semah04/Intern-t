package tn.esprit.internitserveur.Service;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.multipart.MultipartFile;
import tn.esprit.internitserveur.Entity.Reclamation;
import tn.esprit.internitserveur.Entity.ReclamationTag;

import java.io.IOException;
import java.util.List;
import java.util.Map;

public interface ReclamationService {

    @PreAuthorize("hasRole('Admin')")
    public List<Reclamation> retrieveAllReclamations();
    public Reclamation getReclamation(Integer idReclamation);
    public Reclamation addReclamation (Reclamation reclamation);
//    public Reclamation addReclamationImg(Reclamation reclamation, MultipartFile attachment) throws IOException;
    public Reclamation updateReclamation(Integer idReclamation, Reclamation reclamation);
    public Reclamation removeReclamation(Integer idReclamation);

    public Reclamation getReclAndReponseById(Integer id);
    public Reclamation getReclAndReponseAndUserById(Integer id);
    public List<Reclamation> getUserReclamations(String username);
    public List<Reclamation> getAllReclamationsAdmin();

    public Long getTotalReclamations();
    public Map<ReclamationTag, Long> getTotalReclamationsByTag();
    public Double getAverageResponseTime();
    public Map<String, Long> getReclamationsByTag();
    public Map<String, Long> getReclamationsWithoutResponse();
    public void saveFile(MultipartFile file, String uploadDir) throws IOException;
    public List<Reclamation> findUnansweredReclamations();


}
