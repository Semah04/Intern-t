package tn.esprit.internitserveur.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.Date;
import java.util.Set;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Publication {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idPublication;

    private String titrePublication;
    private String descriptionPublication;
    private Integer nbrPlace;
    private LocalDateTime Datefin;
    @Enumerated(EnumType.STRING)
    private Status status;
    private LocalDateTime datecreation;
    private String entreprise;
    private String typeoffre;
    @JsonIgnore
    @ManyToMany(cascade = CascadeType.ALL)
    Set<Postulation> postulations;

}
