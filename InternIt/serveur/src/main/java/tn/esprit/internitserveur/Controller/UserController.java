package tn.esprit.internitserveur.Controller;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import jakarta.annotation.Resource;
import lombok.AllArgsConstructor;
import org.springframework.boot.autoconfigure.security.oauth2.resource.OAuth2ResourceServerProperties;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tn.esprit.internitserveur.Dto.UpdatePasswordDto;
import tn.esprit.internitserveur.Dto.UserInfosDto;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Repository.UserRepository;
import tn.esprit.internitserveur.Service.UserService;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Date;
import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/api/users")
public class UserController {
    UserService userService;
    UserRepository userRepository;
    PasswordEncoder passwordEncoder;
    private static final String UPLOAD_DIR = "src/main/resources/uploads";

    public static final String SECRET ="9F54CNpioi09kyzYe4vc3NaviFL6i6I9ZsdDykaVtIvwsjz4LUQPnTAMa2mpZwy9";

    @PostMapping("/add")//http://localhost:8090/api/users/add
    public ResponseEntity<User> addUser(@RequestBody User user){
        User newUser = userService.addUser(user);
        return new ResponseEntity<>(newUser, HttpStatus.CREATED);
    }

    @GetMapping("/all") //http://localhost:8090/api/users/all
   // @PreAuthorize("hasRole('Admin')")
    public ResponseEntity<List<User>> getAllUsers(){
        List<User> users = userService.retrieveAllUser();
        return new ResponseEntity<>(users, HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}") //http://localhost:8090/api/users/delete/
    public ResponseEntity<Void> deleteUser(@PathVariable("id") Integer id){
        userService.removeUser(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping("/findById/{id}") //http://localhost:8090/api/users/findById/
    public ResponseEntity<User> getUserById(@PathVariable("id") Integer id){
        User user = userService.getUserById(id);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    @GetMapping("/findByEmail/{email}") //http://localhost:8090/api/users/findByEmail/
    public ResponseEntity<User> getUserByEmail(@PathVariable("email") String email){
        User user = userService.getUserByEmail(email);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    @PutMapping("/activate/{userId}")
    public ResponseEntity<?> activateUser(@PathVariable("userId") Integer userId) {
        userService.activateUser(userId);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/deactivate/{userId}")
    public ResponseEntity<?> deactivateUser(@PathVariable("userId") Integer userId) {
        userService.deactivateUser(userId);
        return ResponseEntity.ok().build();
    }
    @GetMapping("/current")
    public ResponseEntity<User> getCurrentUser(Authentication authentication) {
        // Vérifier si l'utilisateur est authentifié
        if (authentication != null && authentication.isAuthenticated()) {
            // Récupérer le nom d'utilisateur de l'utilisateur actuel
            String email = authentication.getName();
            // Rechercher l'utilisateur dans la base de données en utilisant son nom d'utilisateur
            User user = userService.getUserByEmail(email);
            if (user != null) {
                // Retourner l'utilisateur trouvé avec le statut HTTP OK (200)
                return ResponseEntity.ok(user);
            }
        }
        // Si l'utilisateur n'est pas trouvé ou n'est pas authentifié, retourner un statut HTTP NOT FOUND (404)
        return ResponseEntity.notFound().build();
    }
//    @PostMapping("/updateProfile")
//    public ResponseEntity<String> updateUserProfileSansImage(Authentication authentication) {
//        UserInfosDto updatedUser = userService.getUserByEmail(authentication.getName());
//        userService.updateUserProfileSansImage(updatedUser);
//        return ResponseEntity.ok("User profile updated successfully");
//    }
    @PutMapping("/updateInfo")
    public ResponseEntity<String> updateUserInfo(Authentication authentication, @RequestBody UserInfosDto userInfosDto) {
        String userEmail = authentication.getName();
        userService.updateUserInfo(userEmail, userInfosDto);
        return ResponseEntity.ok("User information updated successfully");
    }

    @GetMapping("/user-image")
    public ResponseEntity<byte[]> getUserImage(Authentication authentication) throws IOException {
        String USER_IMAGE_DIRECTORY = "C:/Users/naski/Desktop/projet/InternIt/serveur/src/main/resources/uploads";

        // Get the current user using authentication
        String userEmail = authentication.getName();
        User user = userService.getUserByEmail(userEmail);
        Integer idUser = user.getIdUser();

        Path imagePath = Paths.get(USER_IMAGE_DIRECTORY, "/", user.getImageUser());
        if (Files.exists(imagePath) && Files.isReadable(imagePath)) {
            byte[] imageBytes = Files.readAllBytes(imagePath);
            String fileExtension = Files.probeContentType(imagePath);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.parseMediaType(fileExtension));
            headers.setContentLength(imageBytes.length);
            headers.setContentDispositionFormData("filename", idUser + fileExtension);

            return new ResponseEntity<>(imageBytes, headers, HttpStatus.OK);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }


    @PutMapping("/update-image")
    public ResponseEntity<?> addImageToUser(Authentication authentication,@RequestParam MultipartFile image)
            throws IOException {
        // Check if Authorization header is present and has the Bearer scheme
        User updatedUser = userService.getUserByEmail(authentication.getName());
        Integer idUser = updatedUser.getIdUser();

        return userService.addImageToUser(idUser,image);
    }

    @PutMapping("/updatePassword")
    public ResponseEntity<String> updatePassword(Authentication authentication,
                                                 @RequestBody UpdatePasswordDto updatePasswordDto) {
        String userEmail = authentication.getName();
        User user = userService.getUserByEmail(userEmail);

        // Vérifier si l'ancien mot de passe correspond au mot de passe actuel de l'utilisateur
        if (!passwordEncoder.matches(updatePasswordDto.getOldPassword(), user.getPassword())) {
            // Ancien mot de passe incorrect, renvoyer une réponse avec un code d'état 400 Bad Request et un message d'erreur
            return ResponseEntity.badRequest().body("Ancien mot de passe incorrect");
        }

        // Mettre à jour le mot de passe de l'utilisateur et renvoyer une réponse avec un code d'état 200 OK
        userService.updatePassword(userEmail, updatePasswordDto);
        return ResponseEntity.ok("Mot de passe mis à jour avec succès");
    }


    @GetMapping("/get/emails") //this funct returns all emails. needed in rendezvous creation
    public ResponseEntity<List<String>> getAllUserEmails() {
        List<String> userEmails = userService.getAllUserEmails();
        return ResponseEntity.ok(userEmails);
    }



}
//@PreAuthorize("hasRole('Admin')")