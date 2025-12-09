package tn.esprit.internitserveur.Dto;

import lombok.*;

import java.util.Date;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class UserInfosDto {
    private String nom;
    private String prenom;
    private Integer cin;
    private Integer tel;
    private Date dateNaissance;
}
