package tn.esprit.internitserveur.Dto;

import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UpdatePasswordDto {

    private String password;
    private String passwordRepeat;

    private String oldPassword;

}
