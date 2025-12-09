package tn.esprit.internitserveur.Entity;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("ConventionNonSignee")
public class ConventionNonSignee extends Ressource{
}
