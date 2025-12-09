package tn.esprit.internitserveur.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.Date;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Reponse {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idReponse;

    @Column(name = "contenu")
    private String contenuReponse;

    @Column(name = "date")
    private Date dateReponse;

    @JsonIgnore
    @OneToOne(cascade = CascadeType.ALL)
    Reclamation reclamation;


}
