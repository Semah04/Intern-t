package tn.esprit.internitserveur.Controller;

import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import tn.esprit.internitserveur.Dto.LoginRequest;
import tn.esprit.internitserveur.Dto.LoginResponse;
import tn.esprit.internitserveur.Entity.User;
import tn.esprit.internitserveur.Repository.UserRepository;
import tn.esprit.internitserveur.Service.Jwt.JwtService;
import tn.esprit.internitserveur.Utils.JwtUtil;

import java.io.IOException;

@RestController
@AllArgsConstructor
@RequestMapping("/login")
public class LoginController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;
    @PostMapping
    public LoginResponse login(@RequestBody LoginRequest loginRequest, HttpServletResponse response) throws IOException {
        User user = userRepository.getUserByMail(loginRequest.getEmail());
        if (user == null) {
            throw new BadCredentialsException("Incorrect email or password.");
        }
        if (!user.isActive()) {
            response.sendError(HttpServletResponse.SC_FORBIDDEN, "Your account is banned. Please contact support for assistance.");
            return null;
        }
        try {
            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));
        } catch (BadCredentialsException e) {
            response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Incorrect email or password.");
            return null;
        } catch (DisabledException disabledException) {
            response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Customer is not activated");
            return null;
        }
        final UserDetails userDetails = jwtService.loadUserByUsername(loginRequest.getEmail());
        final String jwt = jwtUtil.generateToken(userDetails.getUsername(), userRepository.getUserByMail(userDetails.getUsername()).getRole());

        return new LoginResponse(jwt);
    }
}
