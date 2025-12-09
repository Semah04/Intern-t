package tn.esprit.internitserveur.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.Set;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Evenement {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idEvenement;

    private String titreEvenement;
    private String descriptionEvenement;
    private Integer nbrPlace;
    private LocalDateTime Datefin;
    @Enumerated(EnumType.STRING)
    private Status status;
    private LocalDateTime datecreation;
    private String image;

    @JsonIgnore
    @ManyToOne
    User user;
}
