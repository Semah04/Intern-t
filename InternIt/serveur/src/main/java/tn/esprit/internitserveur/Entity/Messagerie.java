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

public class Messagerie {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idMessagerie;
    private String contenuMessage;
    private Date dateMessage;

    @ManyToOne
    @JsonIgnore
    User user;

    @ManyToOne
    @JsonIgnore
    Conversation conversation;

}
