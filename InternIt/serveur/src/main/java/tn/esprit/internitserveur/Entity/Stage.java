package tn.esprit.internitserveur.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.Date;
import java.util.Set;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Stage {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idStage;
    @Enumerated(EnumType.STRING)
    private TypeStage typeStage;
    private String lieu;
    private String nomEntreprise;
    private Date dateDebut;
    private Date dateFin;
    @Enumerated(EnumType.STRING)
    private Duree duree;

    @JsonIgnore
    @ManyToOne
    User user;

    @OneToMany(mappedBy = "stage",cascade = CascadeType.ALL)
    Set<Ressource> ressources;

    @OneToMany(mappedBy = "stage",cascade = CascadeType.ALL)
    Set<Journal> journals;





}
