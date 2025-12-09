package tn.esprit.internitserveur.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Evaluation {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idEvaluation;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation motivation;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation espritInitiative;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation evolution;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation responsabilite;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation capaciteTravail;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation adaptation;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation communication;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation expression;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation volonteProgression;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation remarque;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation interetAtivite;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation attentivite;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation capabilite;
    @Enumerated(EnumType.STRING)
    private TypeEvaluation realisationTravail;
    private String signature;
    private String remarqueEncadrant;
    @Enumerated(EnumType.STRING)
    private AvisFinal avisFinal;
    private Float moyenne;

    @JsonIgnore
    @OneToOne
    Rapport rapport;

    @JsonIgnore
    @OneToOne
    Journal journal;
}
