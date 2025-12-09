package tn.esprit.internitserveur.Controller;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Dto.SignupRequest;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Service.UserService;

@RequestMapping("/signup")
@RestController
@AllArgsConstructor
public class SignupController {
    private UserService userService;


    @PostMapping
    public ResponseEntity<?> signupCustomer(@RequestBody SignupRequest signupRequest) {
        User createdCustomer = userService.createCustomer(signupRequest);
        if (createdCustomer != null) {
            userService.sendConfirmationEmail(createdCustomer);
            return ResponseEntity.status(HttpStatus.CREATED).body("User created successfully. Please check your email for confirmation.");
        } else {
            return ResponseEntity.badRequest().body("Email already exists.");
        }
    }

    @GetMapping("/confirm")
    public ResponseEntity<?> confirmSignup(@RequestParam("token") String token) {
        boolean isConfirmed = userService.confirmSignup(token);
        if (isConfirmed) {
            return ResponseEntity.ok("Signup confirmed successfully!");
        } else {
            return ResponseEntity.badRequest().body("Invalid or expired token.");
        }
    }
}
//    @PostMapping
//    public ResponseEntity<?> signupCustomer(@RequestBody SignupRequest signupRequest) {
//        User createdCustomer = userService.createCustomer(signupRequest);
//        return ResponseEntity.status(HttpStatus.CREATED).body(createdCustomer);
//    }