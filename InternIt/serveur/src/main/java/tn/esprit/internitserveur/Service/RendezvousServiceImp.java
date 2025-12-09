package tn.esprit.internitserveur.Service;

import org.apache.tomcat.util.http.fileupload.FileUploadException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import tn.esprit.internitserveur.Entity.Rendezvous;
import tn.esprit.internitserveur.Repository.RendezvousRepository;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class RendezvousServiceImp implements RendezvousService {

    @Autowired
    RendezvousRepository rendezvousRepository;


    private static final Logger logger = LoggerFactory.getLogger(ReclamationServiceImp.class);


    public List<Rendezvous> getAllRendezvousByOrganizer(String username) {
        return rendezvousRepository.findByUsername(username);
    }

    public List<Rendezvous> getAllRendezvous() {
        return rendezvousRepository.findAll();
    }

    @Override
    public Rendezvous addRendezvous(Rendezvous rendezvous) {
        return rendezvousRepository.save(rendezvous);
    }

    public Rendezvous getRendezvousById(Integer id) {
        return rendezvousRepository.findById(id).orElse(null);
    }

    public void updateRendezvous(Rendezvous rendezvous, List<String> participants) {
        rendezvous.setParticipants(participants);
        rendezvousRepository.save(rendezvous);
    }

    public void deleteRendezvous(Rendezvous rendezvous) {
        // Delete associated participants
        rendezvous.getParticipants().clear();

        // Delete the rendezvous entity
        rendezvousRepository.delete(rendezvous);
    }


//
//
//    //    STATISTICS
//    public Long getTotalReclamations() {
//        return reclamationRepository.count();
//    }
//
//    public Map<ReclamationTag, Long> getTotalReclamationsByTag() {
//        List<Object[]> result = reclamationRepository.countByTag();
//        Map<ReclamationTag, Long> reclamationsByTag = new HashMap<>();
//        for (Object[] row : result) {
//            ReclamationTag tag = (ReclamationTag) row[0];
//            Long count = (Long) row[1];
//            reclamationsByTag.put(tag, count);
//        }
//        return reclamationsByTag;
//    }
//
//    public Double getAverageResponseTime() {
//        List<Reclamation> reclamationsWithResponse = reclamationRepository.findAllByReponseIsNotNull();
//        long totalResponseTime = 0;
//        for (Reclamation reclamation : reclamationsWithResponse) {
//            totalResponseTime += reclamation.getReponse().getDateReponse().getTime() - reclamation.getDateReclamation().getTime();
//        }
//        return reclamationsWithResponse.isEmpty() ? 0 : totalResponseTime / (double) reclamationsWithResponse.size();
//    }
//
//    @Override
//    public Map<String, Long> getReclamationsByTag() {
//        // Fetch reclamations from the repository
//        List<Reclamation> reclamations = reclamationRepository.findAll();
//
//        // Create a new map to store the distribution of reclamations by tag
//        Map<String, Long> reclamationsByTag = new HashMap<>();
//
//        // Count the number of reclamations for each tag
//        for (ReclamationTag tag : ReclamationTag.values()) {
//            long count = reclamations.stream()
//                    .filter(reclamation -> reclamation.getTag() == tag)
//                    .count();
//            reclamationsByTag.put(tag.name(), count); // Convert ReclamationTag to String
//        }
//        return reclamationsByTag;
//    }
//
//    public Map<String, Long> getReclamationsWithoutResponse() {
//        Long reclamationsWithResponseCount = reclamationRepository.countByReponseIsNotNull();
//        Long totalReclamationsCount = reclamationRepository.count();
//        Long reclamationsWithoutResponseCount = totalReclamationsCount - reclamationsWithResponseCount;
//
//        Map<String, Long> reclamationsData = new HashMap<>();
//        reclamationsData.put("WithResponse", reclamationsWithResponseCount);
//        reclamationsData.put("WithoutResponse", reclamationsWithoutResponseCount);
//
//        return reclamationsData;
//    }
//
//    public void saveFile(MultipartFile file, String uploadDir) throws FileUploadException {
//        try {
//            // Check if the directory exists, if not, create it
//            File directory = new File(uploadDir);
//            if (!directory.exists()) {
//                if (!directory.mkdirs()) {
//                    throw new IOException("Failed to create directory: " + uploadDir);
//                }
//            }
//
//            // Transfer the file to the upload directory
//            File destFile = new File(uploadDir + File.separator + file.getOriginalFilename());
//            file.transferTo(destFile);
//        } catch (IOException e) {
//            logger.error("Failed to save file: " + e.getMessage());
//            throw new FileUploadException("Failed to save file", e);
//        }
//    }
//
//    @Scheduled(cron = "0 0 9 * * *") // Run at 9 AM every day
//    public void checkUnansweredReclamations() {
//        List<Reclamation> unansweredReclamations = findUnansweredReclamations();
//        int unansweredCount = unansweredReclamations.size();
//
//        // Print the total number of unanswered reclamations
//        System.out.println("Total Unanswered Reclamations: " + unansweredCount);
//    }
//    public List<Reclamation> findUnansweredReclamations() {
//        List<Reclamation> allReclamations = reclamationRepository.findAll();
//        List<Reclamation> unansweredReclamations = new ArrayList<>();
//
//        for (Reclamation reclamation : allReclamations) {
//            if (reclamation.getReponse() == null) {
//                unansweredReclamations.add(reclamation);
//            }
//        }
//
//        return unansweredReclamations;
//    }
//
}
