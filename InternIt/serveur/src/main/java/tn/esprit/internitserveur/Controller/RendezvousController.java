package tn.esprit.internitserveur.Controller;

import jakarta.servlet.http.HttpServletRequest;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tn.esprit.internitserveur.Entity.Rendezvous;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Service.RendezvousService;
import tn.esprit.internitserveur.Service.UserService;
import tn.esprit.internitserveur.Utils.JwtUtil;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@AllArgsConstructor
@RequestMapping("/api/rendezvous")
public class RendezvousController {

    @Autowired
    RendezvousService rendezvousService;
    @Autowired
    UserService userService;


    @GetMapping("/all/byOrganizer") //http://localhost:8090/api/rendezvous/all/byOrganizer
    public ResponseEntity<List<Rendezvous>> getAllRendezvous(HttpServletRequest request) {
        String jwtToken = request.getHeader("Authorization").substring(7);
        String username = JwtUtil.extractUsername(jwtToken);

        List<Rendezvous> userRendezvous = rendezvousService.getAllRendezvousByOrganizer(username);
        return new ResponseEntity<>(userRendezvous, HttpStatus.OK);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Rendezvous>> getAllRendezvous() {
        List<Rendezvous> allRendezvous = rendezvousService.getAllRendezvous();
        return new ResponseEntity<>(allRendezvous, HttpStatus.OK);
    }

    @GetMapping("/{id}") //http://localhost:8090/api/rendezvous/{id]
    public ResponseEntity<?> getRendezvousById(@PathVariable Integer id) {
        Rendezvous rendezvous = rendezvousService.getRendezvousById(id);
        if (rendezvous != null) {
            return new ResponseEntity<>(rendezvous, HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Rendezvous not found", HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/update/{id}") //http://localhost:8090/api/rendezvous/update/{id]
    public ResponseEntity<?> updateRendezvous(@PathVariable Integer id, @RequestBody Rendezvous updatedRendezvous) {
        Rendezvous rendezvous = rendezvousService.getRendezvousById(id);
        if (rendezvous != null) {
            rendezvous.setTitle(updatedRendezvous.getTitle());
            rendezvous.setDescription(updatedRendezvous.getDescription());
            rendezvous.setLocation(updatedRendezvous.getLocation());
            rendezvous.setStartDate(updatedRendezvous.getStartDate());
            rendezvous.setStartTime(updatedRendezvous.getStartTime());
            rendezvous.setEndDate(updatedRendezvous.getEndDate());
            rendezvous.setEndTime(updatedRendezvous.getEndTime());
            rendezvous.setStatus(updatedRendezvous.getStatus());
            rendezvous.setReminder(updatedRendezvous.getReminder());
            rendezvous.setAssociatedInternship(updatedRendezvous.getAssociatedInternship());
            List<String> participants = updatedRendezvous.getParticipants();

            // Save the updated rendezvous
            rendezvousService.updateRendezvous(rendezvous, participants);
            return new ResponseEntity<>(rendezvous, HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Rendezvous not found", HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/delete/{id}") //http://localhost:8090/api/rendezvous/delete/{id]
    public ResponseEntity<?> deleteRendezvous(@PathVariable Integer id) {
        Rendezvous rendezvous = rendezvousService.getRendezvousById(id);
        if (rendezvous != null) {
            rendezvousService.deleteRendezvous(rendezvous);
            return new ResponseEntity<>("Rendezvous deleted successfully", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Rendezvous not found", HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping("/addRdvAndAffectToUser")//http://localhost:8090/api/rendezvous/addRdvAndAffectToUser
    public ResponseEntity<?> addRendezvous(@RequestBody Rendezvous rendezvous, HttpServletRequest request) {
        // Extract user information from the HTTP request headers
        String jwtToken = request.getHeader("Authorization").substring(7);
        String username = JwtUtil.extractUsername(jwtToken);

        // Retrieve user details based on username
        User user = userService.getUserByEmail(username);

        if (user != null) {
            // Associate user ID with reclamation
            rendezvous.setUser(user);

            // Set the organizer field
            rendezvous.setOrganizer(user.getEmail());

            // Save the reclamation
            Rendezvous savedRendezvous = rendezvousService.addRendezvous(rendezvous);
            return new ResponseEntity<>(savedRendezvous, HttpStatus.CREATED);
        } else {
            String errorMessage = "User not found for username: " + username;
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorMessage);
        }
    }

//    @GetMapping("/totalReclamations")
//    public ResponseEntity<Long> getTotalReclamations() {
//        Long totalReclamations = reclamationService.getTotalReclamations();
//        return ResponseEntity.ok(totalReclamations);
//    }
//
//    @GetMapping("/totalByTag")
//    public ResponseEntity<Map<ReclamationTag, Long>> getTotalReclamationsByTag() {
//        Map<ReclamationTag, Long> reclamationsByTag = reclamationService.getTotalReclamationsByTag();
//        return ResponseEntity.ok(reclamationsByTag);
//    }
//
//    @GetMapping("/averageResponseTime")
//    public ResponseEntity<Double> getAverageResponseTime() {
//        Double averageResponseTime = reclamationService.getAverageResponseTime();
//        return ResponseEntity.ok(averageResponseTime);
//    }
//
//    @GetMapping("/byTag")
//    public ResponseEntity<Map<String, Long>> getReclamationsByTag() {
//        Map<String, Long> reclamationsByTag = reclamationService.getReclamationsByTag()
//                .entrySet()
//                .stream()
//                .collect(Collectors.toMap(
//                        entry -> entry.getKey().toString(), // Convert ReclamationTag to String
//                        Map.Entry::getValue
//                ));
//        return ResponseEntity.ok(reclamationsByTag);
//    }
//
//    @GetMapping("/withoutResponse")
//    public ResponseEntity<?> getReclamationsWithoutResponse() {
//        try {
//            Map<String, Long> reclamationsWithoutResponse = reclamationService.getReclamationsWithoutResponse();
//            return ResponseEntity.ok(reclamationsWithoutResponse);
//        } catch (Exception e) {
//            return ResponseEntity.status(500).body("Error occurred while fetching reclamations without response");
//        }
//    }


}
