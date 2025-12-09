package tn.esprit.internitserveur.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Reaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;
    ReactionType type ;
    @ManyToOne
    @JoinColumn(name = "post_id", referencedColumnName = "idPost")
    Post post ;
    @ManyToOne
    @JoinColumn(name = "user_id", referencedColumnName = "idUser")
    User user ;


}
