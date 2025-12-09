package tn.esprit.internitserveur.Entity;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("DemandeStage")
public class DemandeStage extends Ressource{
}
