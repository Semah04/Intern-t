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
public class Journal {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idJournal;
    private String tache;
    private Date dateJournal;

    @JsonIgnore
    @OneToOne
    Evaluation evaluation;

    @JsonIgnore
    @ManyToOne
    Stage stage;
}
