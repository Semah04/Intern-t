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
@Inheritance(strategy= InheritanceType.SINGLE_TABLE)
public abstract class Ressource {
    @Id
    @GeneratedValue(strategy=GenerationType.AUTO)
    private  Integer idRessource;
    private  String file;

    @ManyToOne
    @JsonIgnore
    Stage stage;
}
