package tn.esprit.internitserveur.Controller;

import jakarta.servlet.http.HttpServletRequest;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tn.esprit.internitserveur.Entity.Reclamation;
import tn.esprit.internitserveur.Entity.ReclamationTag;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Repository.ReclamationRepository;
import tn.esprit.internitserveur.Service.ReclamationService;
import tn.esprit.internitserveur.Service.UserService;
import tn.esprit.internitserveur.Utils.JwtUtil;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@AllArgsConstructor
@RequestMapping("/api/reclamations")
public class ReclamationController {

    @Autowired
    ReclamationService reclamationService;
    @Autowired
    UserService userService;

    @Autowired
    ReclamationRepository reclamationRepository;

    @GetMapping("/all-admin") // http://localhost:8090/api/reclamations/all-admin
    public ResponseEntity<List<Reclamation>> getAllReclamations() {
        List<Reclamation> allReclamations = reclamationService.getAllReclamationsAdmin();
        return new ResponseEntity<>(allReclamations, HttpStatus.OK);
    }

    @GetMapping("/all")//http://localhost:8090/api/reclamations/all
    public ResponseEntity<List<Reclamation>> getAllReclamations(HttpServletRequest request) {
        String jwtToken = request.getHeader("Authorization").substring(7); // Assuming "Bearer " prefix
        String username = JwtUtil.extractUsername(jwtToken);

        List<Reclamation> userReclamations = reclamationService.getUserReclamations(username);
        return new ResponseEntity<>(userReclamations, HttpStatus.OK);
    }

    @GetMapping("/{id}") //http://localhost:8090/api/reclamations/
    public ResponseEntity<Reclamation> getReclamationById(@PathVariable("id") Integer idReclamation){
        Reclamation reclamation = reclamationService.getReclamation(idReclamation);
        return new ResponseEntity<>(reclamation, HttpStatus.OK);
    }

//    @PostMapping("/add")//http://localhost:8090/api/reclamations/add
//    public ResponseEntity<Reclamation> addReclamation(@RequestBody Reclamation reclamation){
//        Reclamation newReclamation = reclamationService.addReclamation(reclamation);
//        return new ResponseEntity<>(newReclamation, HttpStatus.CREATED);
//    }

    @PutMapping("/update/{idReclamation}")
    public Reclamation updateReclamation(@PathVariable Integer idReclamation, @RequestBody Reclamation reclamation) {
        return reclamationService.updateReclamation(idReclamation, reclamation);
    }

    @DeleteMapping("/delete/{id}") //http://localhost:8090/api/reclamations/delete/
    public ResponseEntity<Void> deleteReclamation(@PathVariable("id") Integer idReclamation){
        reclamationService.removeReclamation(idReclamation);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @GetMapping("/getReclAndReponseById/{id}")
    public ResponseEntity<Reclamation> getReclamationWithReponse(@PathVariable Integer id) {
        Reclamation reclamation = reclamationService.getReclAndReponseById(id);
        if (reclamation != null) {
            return new ResponseEntity<>(reclamation, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
//    @GetMapping("/getReclAndReponseById22/{id}")
//    public ResponseEntity<?> getReclamationWithReponse(@PathVariable Integer id) {
//        Reclamation reclamation = reclamationService.getReclAndReponseById(id);
//        if (reclamation != null) {
//            // Construct a response object containing reclamation details and image path
//            Reclamation response = new Reclamation();
//            response.setId(reclamation.getId());
//            response.setTitreReclamation(reclamation.getTitreReclamation());
//            response.setDescription(reclamation.getDescription());
//            response.setDate(reclamation.getDate());
//            response.setImagePath(reclamation.getAttachment());
//
//            return new ResponseEntity<>(response, HttpStatus.OK);
//        } else {
//            String errorMessage = "Reclamation not found for id: " + id;
//            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorMessage);
//        }
//    }

    @GetMapping("/getReclAndReponseAndUserById/{id}")
    public ResponseEntity<Reclamation> getReclamationWithReponseAndUser(@PathVariable Integer id) {
        Reclamation reclamation = reclamationService.getReclAndReponseAndUserById(id);
        if (reclamation != null) {
            return new ResponseEntity<>(reclamation, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }


    @PostMapping("/add")//http://localhost:8090/api/reclamations/add
    public ResponseEntity<Reclamation> addReclamation(@RequestBody Reclamation reclamation){
        Reclamation newReclamation = reclamationService.addReclamation(reclamation);
        return new ResponseEntity<>(newReclamation, HttpStatus.CREATED);
    }

//    @PostMapping("/addRecAndAffectToUser")//http://localhost:8090/api/reclamations/addRecAndAffectToUser
//    public ResponseEntity<?> createReclamation(@RequestBody Reclamation reclamation, HttpServletRequest request) {
//        // Extract user information from the HTTP request headers
//        String jwtToken = request.getHeader("Authorization").substring(7); // Assuming "Bearer " prefix
//        String username = JwtUtil.extractUsername(jwtToken);
//
//        // Retrieve user details based on username
//        User user = userService.getUserByEmail(username);
//
//        if (user != null) {
//            // Associate user ID with reclamation
//            reclamation.setUser(user); // Assuming Reclamation entity has a userId field
//
//            // Save the reclamation
//            Reclamation savedReclamation = reclamationService.addReclamation(reclamation);
//            return new ResponseEntity<>(savedReclamation, HttpStatus.CREATED);
//        } else {
//            String errorMessage = "User not found for username: " + username;
//            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorMessage);
//        }
//    }

    @PostMapping("/addRecAndAffectToUser") // http://localhost:8090/api/reclamations/addRecAndAffectToUser
    public ResponseEntity<?> createReclamation(@RequestParam(value = "attachment", required = false) MultipartFile file,
                                               @RequestParam("titreReclamation") String title,
                                               @RequestParam("contenuReclamation") String description,
                                               @RequestParam("dateReclamation") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Date dateReclamation,
                                               @RequestParam("tag") ReclamationTag tag,
                                               HttpServletRequest request) {
        try {
            // Extract user information from the HTTP request headers
            String jwtToken = request.getHeader("Authorization").substring(7); // Assuming "Bearer " prefix
            String username = JwtUtil.extractUsername(jwtToken);

            // Retrieve user details based on username
            User user = userService.getUserByEmail(username);

            if (user != null) {
                // Create a Reclamation object with the provided title and description
                Reclamation reclamation = new Reclamation();
                reclamation.setTitreReclamation(title);
                reclamation.setContenuReclamation(description);
                reclamation.setDateReclamation(dateReclamation);
                reclamation.setTag(tag);
                reclamation.setUser(user);

                // Validate the uploaded file
                if (file != null && !file.isEmpty()) {
                    // Check file size (max 5MB)
                    if (file.getSize() > 5 * 1024 * 1024) {
                        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("File size exceeds the limit (5MB).");
                    }

                    // Check image resolution
                    try (InputStream inputStream = file.getInputStream()) {
                        BufferedImage image = ImageIO.read(inputStream);
                        if (image != null && (image.getWidth() > 3000 || image.getHeight() > 3000)) {
                            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Image resolution exceeds the limit (3000x3000).");
                        }
                    } catch (IOException e) {
                        return new ResponseEntity<>("Failed to read image", HttpStatus.INTERNAL_SERVER_ERROR);
                    }

                    // Save the uploaded file path to the reclamation
                    String uploadDir = System.getProperty("user.dir") + "/uploads/";
                    String fileName = StringUtils.cleanPath(file.getOriginalFilename());
                    String filePath = uploadDir + fileName;
                    File uploadedFile = new File(filePath);
                    file.transferTo(uploadedFile);
                    reclamation.setAttachment(filePath);
                }

                // Save the reclamation
                Reclamation savedReclamation = reclamationService.addReclamation(reclamation);
                return new ResponseEntity<>(savedReclamation, HttpStatus.CREATED);
            } else {
                String errorMessage = "User not found for username: " + username;
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorMessage);
            }
        } catch (IOException e) {
            return new ResponseEntity<>("Failed to upload file", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/totalReclamations")
    public ResponseEntity<Long> getTotalReclamations() {
        Long totalReclamations = reclamationService.getTotalReclamations();
        return ResponseEntity.ok(totalReclamations);
    }

    @GetMapping("/totalByTag")
    public ResponseEntity<Map<ReclamationTag, Long>> getTotalReclamationsByTag() {
        Map<ReclamationTag, Long> reclamationsByTag = reclamationService.getTotalReclamationsByTag();
        return ResponseEntity.ok(reclamationsByTag);
    }

    @GetMapping("/averageResponseTime")
    public ResponseEntity<Double> getAverageResponseTime() {
        Double averageResponseTime = reclamationService.getAverageResponseTime();
        return ResponseEntity.ok(averageResponseTime);
    }

    @GetMapping("/byTag")
    public ResponseEntity<Map<String, Long>> getReclamationsByTag() {
        Map<String, Long> reclamationsByTag = reclamationService.getReclamationsByTag()
                .entrySet()
                .stream()
                .collect(Collectors.toMap(
                        entry -> entry.getKey().toString(), // Convert ReclamationTag to String
                        Map.Entry::getValue
                ));
        return ResponseEntity.ok(reclamationsByTag);
    }

    @GetMapping("/withoutResponse")
    public ResponseEntity<?> getReclamationsWithoutResponse() {
        try {
            Map<String, Long> reclamationsWithoutResponse = reclamationService.getReclamationsWithoutResponse();
            return ResponseEntity.ok(reclamationsWithoutResponse);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error occurred while fetching reclamations without response");
        }
    }

//    @PostMapping("/upload")
//    public ResponseEntity<String> handleFileUpload(@RequestParam("attachement") MultipartFile file) {
//        if (file.isEmpty()) {
//            return new ResponseEntity<>("Please select a file to upload", HttpStatus.BAD_REQUEST);
//        }
//
//        try {
//            // Validate file type
//            if (!Arrays.asList("image/jpeg", "image/jpg", "image/png", "image/gif").contains(file.getContentType())) {
//                return new ResponseEntity<>("Unsupported file type", HttpStatus.BAD_REQUEST);
//            }
//
//            // Set a maximum file size limit (e.g., 5MB)
//            if (file.getSize() > 5 * 1024 * 1024) {
//                return new ResponseEntity<>("File size exceeds the limit", HttpStatus.BAD_REQUEST);
//            }
//
//            // Specify the directory where you want to save the file
//            String uploadDir = System.getProperty("user.dir") + "/uploads/";
//            // Create the upload directory if it doesn't exist
//            Path path = Paths.get(uploadDir);
//            if (!Files.exists(path)) {
//                Files.createDirectories(path);
//            }
//
//            // Sanitize the file name
//            String fileName = StringUtils.cleanPath(file.getOriginalFilename());
//
//            // Prevent overwriting existing files
//            File uploadedFile = new File(uploadDir + fileName);
//            if (uploadedFile.exists()) {
//                return new ResponseEntity<>("File already exists", HttpStatus.BAD_REQUEST);
//            }
//
//            // Save the file using the service
//            reclamationService.saveFile(file, uploadDir);
//
//            return ResponseEntity.ok("File uploaded successfully: " + fileName);
//        } catch (IOException e) {
//            return new ResponseEntity<>("Failed to upload file", HttpStatus.INTERNAL_SERVER_ERROR);
//        }
//    }



}