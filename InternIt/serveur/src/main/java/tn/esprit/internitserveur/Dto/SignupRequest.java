package tn.esprit.internitserveur.Dto;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.*;
import tn.esprit.internitserveur.Entity.Role;

import java.util.Date;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class SignupRequest {
    private String nom;
    private String prenom;
    private String email;
    private String identifiant;
    private Integer cin;
    private Integer tel;
    private String imageUser;
    private String password;
    private Date dateNaissance;
    @Enumerated(EnumType.STRING)
    private Role role;
}
