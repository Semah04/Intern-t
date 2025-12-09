package tn.esprit.internitserveur.Service;

import org.springframework.http.ResponseEntity;
import org.springframework.web.multipart.MultipartFile;
import tn.esprit.internitserveur.Dto.SignupRequest;
import tn.esprit.internitserveur.Dto.UpdatePasswordDto;
import tn.esprit.internitserveur.Dto.UserInfosDto;
import tn.esprit.internitserveur.Entity.User;

import java.io.IOException;
import java.util.Date;
import java.util.List;

public interface UserService {
    List<User> retrieveAllUser();

    User addUser(User user);

    User updateUser(User user, Integer idUser);

    User update(User user);

    void removeUser(Integer idUsers);

    User getUserById(Integer id);

    User getUserByEmail(String email);

    User createCustomer(SignupRequest signupRequest);

    void activateUser(Integer userId);

    void deactivateUser(Integer userId);

    void sendConfirmationEmail(User user);

    boolean confirmSignup(String token);

    String generateToken(String email);

    User getCurrentUser();
  
//    void uploadImage(Integer userId, MultipartFile file);
  

  
    void requestPasswordReset(String email);

    void resetPassword(String email, String newPassword, String resetToken);

    String generateResetToken();

    void updateUserInfo(String userEmail, UserInfosDto userInfosDto);

    ResponseEntity<?> addImageToUser(Integer userId, MultipartFile image);

    void updatePassword(String userEmail, UpdatePasswordDto updatePasswordDto);

    public List<String> getAllUserEmails();


}
