package tn.esprit.internitserveur.Dto;

import lombok.Data;
import tn.esprit.internitserveur.Entity.ReactionType;

@Data
public class ReactionDto {
    Integer idUser ;
    Integer idPost ;
    ReactionType type;
}
