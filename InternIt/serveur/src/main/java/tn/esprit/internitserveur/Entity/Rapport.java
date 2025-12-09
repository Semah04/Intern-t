package tn.esprit.internitserveur.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Rapport {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idRapport;

    private String contenuRapport;

    @JsonIgnore
    @OneToOne
    Evaluation evaluation;
}
