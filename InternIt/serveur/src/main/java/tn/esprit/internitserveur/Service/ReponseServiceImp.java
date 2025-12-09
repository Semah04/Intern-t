package tn.esprit.internitserveur.Service;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.esprit.internitserveur.Entity.Reclamation;
import tn.esprit.internitserveur.Entity.Reponse;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Repository.ReclamationRepository;
import tn.esprit.internitserveur.Repository.ReponseRepository;

import java.util.Date;
import java.util.List;

@Service
public class ReponseServiceImp implements ReponseService {

    @Autowired
    ReponseRepository reponseRepository;

    @Autowired
    ReclamationRepository reclamationRepository;

    @Override
    public List<Reponse> retrieveAllReponses() {
        return reponseRepository.findAll();
    }

    @Override
    public Reponse getReponse(Integer idReponse) {
        return reponseRepository.findById(idReponse).orElse(null);
    }

    @Override
    public Reponse addReponse(Reponse reponse) {
        return reponseRepository.save(reponse);
    }

    public Reponse updateReponse(Integer idReponse, Reponse reponse) {
        Reponse existingReponse = reponseRepository.findById(idReponse).orElse(null);
        // update details
        existingReponse.setContenuReponse(reponse.getContenuReponse());
        existingReponse.setDateReponse(reponse.getDateReponse());
        return reponseRepository.save(existingReponse);
    }

    @Override
    public Reponse removeReponse(Integer idReponse){
        Reponse reponseToDelete = reponseRepository.findById(idReponse).orElse(null);

        reponseRepository.delete(reponseToDelete);
        return reponseToDelete;
    }

    @Transactional
    public Reponse addRepAndAffectToReclamation(Integer idReponse, Integer idReclamation) {
        // Retrieve the Reponse entity
        Reponse reponse = reponseRepository.findById(idReponse).orElse(null);
        if (reponse == null) {
            // Handle the case where Reponse entity is not found
            return null;
        }

        // Retrieve the Reclamation entity
        Reclamation reclamation = reclamationRepository.findById(idReclamation).orElse(null);
        if (reclamation == null) {
            // Handle the case where Reclamation entity is not found
            return null;
        }

        // Associate the Reponse entity with the Reclamation
        reponse.setReclamation(reclamation);

        // Save the changes
        reponse = reponseRepository.save(reponse);

        // Update the Reclamation entity with the idReponse
        reclamation.setReponse(reponse);

        // Save the updated Reclamation entity
        reclamationRepository.save(reclamation);

        return reponse;
    }


//    public Reponse addReponseToReclamation(Integer reclamationId, String contenuReponse) {
//        // Step 1: Retrieve the Reclamation entity
//        Optional<Reclamation> optionalReclamation = reclamationRepository.findById(reclamationId);
//        if (optionalReclamation.isPresent()) {
//            Reclamation reclamation = optionalReclamation.get();
//
//            // Step 2: Create a new Reponse entity and set its properties
//            Reponse reponse = new Reponse();
//            reponse.setContenuReponse(contenuReponse);
//            reponse.setDateReponse(new Date()); // Set the current date or any desired date
//
//            // Step 3: Associate the Reclamation entity with the Reponse entity
//            reponse.setReclamation(reclamation);
//
//            // Step 4: Save the Reponse entity
//            return reponseRepository.save(reponse);
//        } else {
//            throw new RuntimeException("Reclamation not found with ID: " + reclamationId);
//        }
//    }

//        @Override
//    public Assurance ajouterAssurance(Assurance a, Integer cinBf, String matricule) {
//        Beneficiaire beneficiaire = beneficiaireRepository.getByCin(cinBf);
//        Contrat contrat = contratRepository.getByMatricule(matricule);
//        a.setBeneficiaire(beneficiaire);
//        a.setContrat(contrat);
//        return assuranceRepository.save(a);
//    }

//        @Transactional
//    public void ajouterPlatAffecterClientEtCuisinier(Plat plat, Integer idClient, Integer idCuisinier) {
//        platRepository.save(plat);
//        Client client = clientRepository.findById(idClient).orElse(null);
//        Cuisinier cuisinier = cuisinierRepository.findById(idCuisinier).orElse(null);
//        Set<Plat> plats = client.getPlats();
//
//        Integer counter = 0;
//
//        for(Plat p : plats) {
//            if(p.getCategorie().equals(Categorie.PRINCIPAL)) {
//                counter++;
//            }
//            if(counter<2){
//                plat.setClient(client);
//            } else if (counter>2 && p.getCategorie().equals(Categorie.ENTREE) || p.getCategorie().equals(Categorie.DESSERT)) {
//                plat.setClient(client);
//            }
//        }
////        log.info("rejected");
//        cuisinier.getPlats().add(plat);
//        platRepository.save(plat);
//    }

//    @Override
//    public Reponse addRepAffRec(Reponse reponse, Integer idReclamation) {
//
//        Reclamation reclamation = reclamationRepository.getReclamationByIdReclamation(idReclamation);
//
//        reponse.getReclamation().addReclamation(reclamation);
//
//        return reponseRepository.save(reponse);
//    }

    public Reponse createReponseAndAssociateWithReclamation(Integer idReclamation, String contenuReponse) {
        // Retrieve the Reclamation entity
        Reclamation reclamation = reclamationRepository.findById(idReclamation)
                .orElseThrow(() -> new RuntimeException("Reclamation not found with ID: " + idReclamation));

        // Create a new Reponse entity
        Reponse reponse = new Reponse();
        reponse.setContenuReponse(contenuReponse);
        reponse.setDateReponse(new Date());

        // Set the Reclamation entity in the Reponse entity
        reponse.setReclamation(reclamation);

        // Save the Reponse entity
        reponse = reponseRepository.save(reponse);

        // Update the Reclamation entity with the Reponse entity
        reclamation.setReponse(reponse);
        reclamationRepository.save(reclamation);

        return reponse;
    }

//    @Override
//    public User getReponseByRecl(Integer idReclamation) {
//        return reponseRepository.getUserByMail(email);
//    }

}
