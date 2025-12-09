package tn.esprit.internitserveur.Service;

import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springdoc.api.OpenApiResourceNotFoundException;
import org.springframework.beans.BeanUtils;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import tn.esprit.internitserveur.Dto.SignupRequest;
import tn.esprit.internitserveur.Dto.UpdatePasswordDto;
import tn.esprit.internitserveur.Dto.UserInfosDto;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Repository.UserRepository;
import tn.esprit.internitserveur.Service.Jwt.EmailService;
import tn.esprit.internitserveur.Utils.EmailTokenUtil;
import tn.esprit.internitserveur.Utils.FileNamingUtil;
import tn.esprit.internitserveur.Utils.FileUploadUtil;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;
import java.util.UUID;


@Service
@AllArgsConstructor
public class UserServiceImp implements UserService{

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;
    private final EmailTokenUtil emailTokenUtil;
    private final AuthenticationFacade  authenticationFacade;
    private final Environment environment;
    private final FileNamingUtil fileNamingUtil;
    private final FileUploadUtil fileUploadUtil;
    private static final String UPLOAD_DIR = "C:/Users/naski/Desktop/projet/InternIt/serveur/src/main/resources/uploads";


    @Override
    public List<User> retrieveAllUser() {
        return userRepository.findAll();
    }

    @Override
    public User addUser(User user) {
        String hashPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(hashPassword);
        user.setActive(true);
        return userRepository.save(user);
    }
    @Override
    public User update(User user) {
        String hashPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(hashPassword);
        return userRepository.save(user);
    }

    @Override
    public User updateUser(User user , Integer idUser) {
        User existingUser = userRepository.findById(idUser).orElse(null);

        // Mettez à jour les informations du profil de l'utilisateur
        existingUser.setNom(user.getNom());
        existingUser.setPrenom(user.getPrenom());
        existingUser.setEmail(user.getEmail());
        existingUser.setIdentifiant(user.getIdentifiant());
        existingUser.setCin(user.getCin());
        existingUser.setTel(user.getTel());
        existingUser.setDateNaissance(user.getDateNaissance());
        existingUser.setImageUser(user.getImageUser());

        // Encode the password
        String hashPassword = passwordEncoder.encode(user.getPassword());
        existingUser.setPassword(hashPassword);

        return userRepository.save(existingUser);
    }


    @Override
    public void removeUser(Integer idUsers) {
        userRepository.deleteById(idUsers);
    }

    @Override
    public User getUserById(Integer id) {
        return userRepository.findById(id).orElse(null);
    }

    @Override
    public User getUserByEmail(String email) {
        return userRepository.getUserByMail(email);
    }

    @Override
    public User createCustomer(SignupRequest signupRequest) {
        if (userRepository.existsByEmail(signupRequest.getEmail())) {
            return null;
        }
        User user = new User();
        BeanUtils.copyProperties(signupRequest,user);

        String hashPassword = passwordEncoder.encode(signupRequest.getPassword());
        user.setPassword(hashPassword);
        User createdCustomer = userRepository.save(user);
        user.setIdUser(createdCustomer.getIdUser());
        return user;
    }

    @Override
    public void sendConfirmationEmail(User user) {
        String token = emailTokenUtil.generateTokenEmail(user.getEmail());
        String confirmationLink = "http://localhost:8090/signup/confirm?token=" + token;
        String emailContent = "Please click the link below to confirm your signup: " + confirmationLink;
        emailService.sendEmail(user.getEmail(), "Confirm Signup", emailContent);
    }

    @Override
    public boolean confirmSignup(String token) {
        String email = emailTokenUtil.extractEmail(token);
        User user = userRepository.findByEmail(email).orElse(null);
        if (user != null) {
            // Confirmer l'inscription de l'utilisateur ici
            user.setActive(true);
            userRepository.save(user);
            return true;
        } else {
            return false;
        }
    }

    @Override
    public String generateToken(String email) {
        return emailTokenUtil.generateTokenEmail(email);
    }

    @Override
    public User getCurrentUser() {
        Authentication authentication = authenticationFacade.getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof User) {
            return (User) authentication.getPrincipal();
        }
        return null;
    }


    @Override
    public void activateUser(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new OpenApiResourceNotFoundException("User not found with id: " + userId));
        user.setActive(true);
        userRepository.save(user);
    }
    @Transactional
    @Override
    public void deactivateUser(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(()-> new OpenApiResourceNotFoundException("User not foud with id: "+userId));
        user.setActive(false);
        userRepository.save(user);
    }
    @Override
    public void requestPasswordReset(String email) {
        String resetToken = UUID.randomUUID().toString();
        User user = userRepository.findByEmail(email).orElse(null);
        if (user != null) {
            user.setResetToken(resetToken);
            userRepository.save(user);
            String resetLink = "http://localhost:8090/reset-password?token=" + resetToken;
            String emailContent = "Pour réinitialiser votre mot de passe, veuillez cliquer sur le lien suivant : " + resetLink;
            emailService.sendEmail(email, "Réinitialisation de mot de passe", emailContent);
        } else {
            throw new RuntimeException("User not found for email: " + email);
        }
    }
    @Override
    public void resetPassword(String email, String newPassword, String resetToken) {
        // Vérifier si le jeton de réinitialisation est valide pour cet utilisateur
        User user = userRepository.findByEmail(email).orElse(null);
        if (user != null && user.getResetToken().equals(resetToken)) {
            // Mettre à jour le mot de passe de l'utilisateur avec le nouveau mot de passe
            user.setPassword(passwordEncoder.encode(newPassword));
            user.setResetToken(null); // Effacer le jeton de réinitialisation après utilisation
            userRepository.save(user);
        } else {
            throw new RuntimeException("Token de réinitialisation de mot de passe invalide");
        }
    }

    public String generateResetToken() {
        return UUID.randomUUID().toString();
    }
     
    @Override
    public void updateUserInfo(String userEmail, UserInfosDto userInfosDto) {
        // Rechercher l'utilisateur dans la base de données par son email
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Mettre à jour les informations de l'utilisateur avec les données du DTO
        user.setNom(userInfosDto.getNom());
        user.setPrenom(userInfosDto.getPrenom());
        user.setCin(userInfosDto.getCin());
        user.setTel(userInfosDto.getTel());
        user.setDateNaissance(userInfosDto.getDateNaissance());

        // Enregistrer les modifications dans la base de données
        userRepository.save(user);
    }

    //neened in create rendezvous
    public List<String> getAllUserEmails() {
        List<User> users = userRepository.findAll();
        return users.stream().map(User::getEmail).collect(Collectors.toList());
    }
    


    @Override
    public ResponseEntity<?> addImageToUser(Integer userId, MultipartFile image) {
        try {
            User user = userRepository.findById(userId).orElse(null);
            if (image != null) {
                String newPhotoName = fileNamingUtil.nameFile(image);
                String oldPhotoName = user.getImageUser();
                System.out.println(oldPhotoName);
                user.setImageUser(newPhotoName);
                File uploadDir = new File(UPLOAD_DIR);
                if (!uploadDir.exists()) {
                    uploadDir.mkdir();
                }
                if(!oldPhotoName.equals("user.png")){
                    fileUploadUtil.deleteFile(oldPhotoName);
                }
                fileUploadUtil.saveFile(image,newPhotoName);
                return ResponseEntity.status(HttpStatus.OK).body(userRepository.save(user));
            }else {

                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("There is no image");
            }
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @Override
    public void updatePassword(String userEmail, UpdatePasswordDto updatePasswordDto) {
        // Fetch user by email
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Check if old password matches
        if (!passwordEncoder.matches(updatePasswordDto.getOldPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Old password doesn't match");
        }

        // Check if new passwords match
        if (!updatePasswordDto.getPassword().equals(updatePasswordDto.getPasswordRepeat())) {
            throw new IllegalArgumentException("New passwords don't match");
        }

        // Update user's password
        user.setPassword(passwordEncoder.encode(updatePasswordDto.getPassword()));
        userRepository.save(user);
    }

}
