package tn.esprit.internitserveur.Entity;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("LettreMotivation")
public class LettreMotivation extends Ressource{
}
