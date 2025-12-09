package tn.esprit.internitserveur.Entity;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("ConventionSignee")
public class ConventionSignee extends Ressource{
}
