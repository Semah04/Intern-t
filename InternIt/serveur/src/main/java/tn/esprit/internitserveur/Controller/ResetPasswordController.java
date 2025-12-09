package tn.esprit.internitserveur.Controller;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import tn.esprit.internitserveur.Service.UserService;

@RestController
@RequestMapping
@AllArgsConstructor
public class ResetPasswordController {
    private final UserService userService;

    @PostMapping("/reset-password/request")
    public ResponseEntity<String> requestPasswordReset(@RequestParam String email) {
        userService.requestPasswordReset(email);
        return ResponseEntity.ok("Email sent for password reset.");
    }
    @PostMapping("/reset-password/reset")
    public ResponseEntity<String> resetPassword(@RequestParam String email, @RequestParam String newPassword, @RequestParam String resetToken) {
        userService.resetPassword(email, newPassword, resetToken);
        return ResponseEntity.ok("Password reset successfully.");
    }

}
