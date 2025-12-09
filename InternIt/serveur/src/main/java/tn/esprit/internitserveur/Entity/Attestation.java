package tn.esprit.internitserveur.Entity;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("Attestation") // Valeur du discriminateur pour Attestation
public class Attestation extends Ressource {

}
