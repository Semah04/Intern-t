package tn.esprit.internitserveur.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.Set;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Postulation {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idPostulation;

    private String cv;
    private String lettreMotivation;

    @JsonIgnore
    @ManyToMany(cascade = CascadeType.ALL,mappedBy = "postulations")
    Set<Publication> publications;

    @JsonIgnore
    @ManyToOne
    User user;


}
