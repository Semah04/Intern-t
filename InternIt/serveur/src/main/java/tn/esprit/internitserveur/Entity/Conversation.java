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
public class Conversation {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idConversation;
    private String listMessage;

    @JsonIgnore
    @OneToMany(mappedBy = "conversation",cascade = CascadeType.ALL)
    Set<Messagerie> messageries;
}
