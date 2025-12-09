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
public class Reclamation {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idReclamation;

    @Column(name = "titre")
    private String titreReclamation;

    @Column(name = "contenu")
    private String contenuReclamation;

    @Column(name = "date")
    private Date dateReclamation;

    @Column(name = "attachment")
    private String attachment;


    @Enumerated(EnumType.STRING)
    private ReclamationTag tag;


    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn
    User user;


    @OneToOne(fetch = FetchType.EAGER, cascade = CascadeType.ALL)
    @JoinColumn
    Reponse reponse;


}