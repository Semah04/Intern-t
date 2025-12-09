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
public class Commentaire {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idCommentaire;

    private String ContenuCommentaire;
    private Date dateCommentaire;

    private String nom;

    @JsonIgnore
    @ManyToOne
    Post post;

}
