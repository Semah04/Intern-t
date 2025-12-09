package tn.esprit.internitserveur.Service;

import org.apache.tomcat.util.http.fileupload.FileUploadException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springdoc.api.OpenApiResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.webjars.NotFoundException;
import tn.esprit.internitserveur.Entity.Reclamation;
import tn.esprit.internitserveur.Entity.ReclamationTag;
import tn.esprit.internitserveur.Entity.Reponse;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Repository.ReclamationRepository;
import tn.esprit.internitserveur.Repository.ReponseRepository;

import java.io.File;
import java.io.IOException;
import java.sql.Timestamp;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.io.IOException;
import java.util.stream.Collectors;

import static java.util.Date.*;

@Service
public class ReclamationServiceImp implements ReclamationService {

    @Autowired
    ReclamationRepository reclamationRepository;

    @Autowired
    ReponseRepository reponseRepository;

    private static final Logger logger = LoggerFactory.getLogger(ReclamationServiceImp.class);


    @Override
    public List<Reclamation> retrieveAllReclamations() {
        return reclamationRepository.findAll();
    }

    @Override
    public Reclamation getReclamation(Integer idReclamation) {
        return reclamationRepository.findById(idReclamation).orElse(null);
    }

    @Override
    public Reclamation addReclamation(Reclamation reclamation) {
        return reclamationRepository.save(reclamation);
    }
//    public Reclamation addReclamationImg(Reclamation reclamation, MultipartFile attachment) throws IOException {
//        // Process the attachment as needed
//        byte[] attachmentBytes = attachment.getBytes();
//        reclamation.setAttachment(attachmentBytes);
//
//        // Save the reclamation
//        return reclamationRepository.save(reclamation);
//    }

    public Reclamation updateReclamation(Integer idReclamation, Reclamation reclamation) {
        Reclamation existingReclamation = reclamationRepository.findById(idReclamation).orElse(null);
        // update details
        existingReclamation.setTitreReclamation(reclamation.getTitreReclamation());
        existingReclamation.setContenuReclamation(reclamation.getContenuReclamation());
        existingReclamation.setDateReclamation(reclamation.getDateReclamation());
//        existingReclamation.setAttachement(reclamation.getAttachement());
        existingReclamation.setTag(reclamation.getTag());
        return reclamationRepository.save(existingReclamation);
    }

    @Override
    public Reclamation removeReclamation(Integer idReclamation){
        Reclamation reclamationToDelete = reclamationRepository.findById(idReclamation).orElse(null);

//        if (reclamationToDelete != null) {
//            // Retrieve the associated Reponse entity
//            Reponse reponse = reclamationToDelete.getReponse();
//
//            if (reponse != null) {
//                // Delete or update the associated Reponse entity
//                // For example, you might choose to delete it
//                reponseRepository.delete(reponse);
//            }
//
//            // Delete the Reclamation entity
//            reclamationRepository.delete(reclamation);
//        }

        reclamationRepository.delete(reclamationToDelete);
        return reclamationToDelete;
    }

//    public Object[] getReclamationAndResponseById(Integer idReclamation) {
//        Optional<Object[]> resultOptional = reponseRepository.findReclamationAndResponseById(idReclamation);
//        if (resultOptional.isPresent()) {
//            return resultOptional.get();
//        }
//        throw new ResponseNotFoundException("Response not found with id: " + responseId);
//    }

//    public Reclamation getReclamationWithReponse(Integer idReclamation) {
//        return reclamationRepository.findReclamationWithReponseById(idReclamation);
//    }
    public Reclamation getReclAndReponseById(Integer id) {
        return reclamationRepository.findByIdWithReponse(id);
    }

    public Reclamation getReclAndReponseAndUserById(Integer id) {
        return reclamationRepository.findByIdWithReponseAndUser(id);
    }

    public List<Reclamation> getUserReclamations(String username) {
        return reclamationRepository.findByUsername(username);
    }

    public List<Reclamation> getAllReclamationsAdmin() {
        return reclamationRepository.findAll();
    }



    //    STATISTICS
    public Long getTotalReclamations() {
        return reclamationRepository.count();
    }

    public Map<ReclamationTag, Long> getTotalReclamationsByTag() {
        List<Object[]> result = reclamationRepository.countByTag();
        Map<ReclamationTag, Long> reclamationsByTag = new HashMap<>();
        for (Object[] row : result) {
            ReclamationTag tag = (ReclamationTag) row[0];
            Long count = (Long) row[1];
            reclamationsByTag.put(tag, count);
        }
        return reclamationsByTag;
    }

    public Double getAverageResponseTime() {
        List<Reclamation> reclamationsWithResponse = reclamationRepository.findAllByReponseIsNotNull();
        long totalResponseTime = 0;
        for (Reclamation reclamation : reclamationsWithResponse) {
            totalResponseTime += reclamation.getReponse().getDateReponse().getTime() - reclamation.getDateReclamation().getTime();
        }
        return reclamationsWithResponse.isEmpty() ? 0 : totalResponseTime / (double) reclamationsWithResponse.size();
    }

    @Override
    public Map<String, Long> getReclamationsByTag() {
        // Fetch reclamations from the repository
        List<Reclamation> reclamations = reclamationRepository.findAll();

        // Create a new map to store the distribution of reclamations by tag
        Map<String, Long> reclamationsByTag = new HashMap<>();

        // Count the number of reclamations for each tag
        for (ReclamationTag tag : ReclamationTag.values()) {
            long count = reclamations.stream()
                    .filter(reclamation -> reclamation.getTag() == tag)
                    .count();
            reclamationsByTag.put(tag.name(), count); // Convert ReclamationTag to String
        }
        return reclamationsByTag;
    }

    public Map<String, Long> getReclamationsWithoutResponse() {
        Long reclamationsWithResponseCount = reclamationRepository.countByReponseIsNotNull();
        Long totalReclamationsCount = reclamationRepository.count();
        Long reclamationsWithoutResponseCount = totalReclamationsCount - reclamationsWithResponseCount;

        Map<String, Long> reclamationsData = new HashMap<>();
        reclamationsData.put("WithResponse", reclamationsWithResponseCount);
        reclamationsData.put("WithoutResponse", reclamationsWithoutResponseCount);

        return reclamationsData;
    }

    public void saveFile(MultipartFile file, String uploadDir) throws FileUploadException {
        try {
            // Check if the directory exists, if not, create it
            File directory = new File(uploadDir);
            if (!directory.exists()) {
                if (!directory.mkdirs()) {
                    throw new IOException("Failed to create directory: " + uploadDir);
                }
            }

            // Transfer the file to the upload directory
            File destFile = new File(uploadDir + File.separator + file.getOriginalFilename());
            file.transferTo(destFile);
        } catch (IOException e) {
            logger.error("Failed to save file: " + e.getMessage());
            throw new FileUploadException("Failed to save file", e);
        }
    }

    @Scheduled(cron = "0 0 9 * * *") // Run at 9 AM every day
    public void checkUnansweredReclamations() {
        List<Reclamation> unansweredReclamations = findUnansweredReclamations();
        int unansweredCount = unansweredReclamations.size();

        // Print the total number of unanswered reclamations
        System.out.println("Total Unanswered Reclamations: " + unansweredCount);
    }
    public List<Reclamation> findUnansweredReclamations() {
        List<Reclamation> allReclamations = reclamationRepository.findAll();
        List<Reclamation> unansweredReclamations = new ArrayList<>();

        for (Reclamation reclamation : allReclamations) {
            if (reclamation.getReponse() == null) {
                unansweredReclamations.add(reclamation);
            }
        }

        return unansweredReclamations;
    }

}
