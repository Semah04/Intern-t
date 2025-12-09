package tn.esprit.internitserveur.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.Date;
import java.util.List;
import java.util.Set;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
@Builder
public class Post {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idPost;

    private String titrePost;
    private String descriptionPost;
    private Date datePost;
    private String imagePost;
    private  Boolean approved = false;



    //@JsonIgnore
    @ManyToOne
    User user;

    //@JsonIgnore
    @OneToMany(cascade = CascadeType.ALL,mappedBy = "post")
    Set<Commentaire> commentaires;



}
