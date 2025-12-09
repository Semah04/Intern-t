import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EvaluationService } from 'src/app/services/evaluation/evaluation.service';
import { Evaluation ,  AvisFinal, TypeEvaluation } from 'src/app/models/evaluation.model';
import { Rapport } from 'src/app/models/rapport.model';

@Component({
  selector: 'app-add-evaluation',
  templateUrl: './add-evaluation.component.html',
  styleUrls: ['./add-evaluation.component.css']
})
export class AddEvaluationComponent implements OnInit {
  FormEvaluation!: FormGroup;
  

  evaluation = new Evaluation(
    0,                  // idEvaluation
    TypeEvaluation.Excellent, // motivation
    TypeEvaluation.Excellent, // espritInitiative
    TypeEvaluation.Excellent, // evolution
    TypeEvaluation.Excellent, // responsabilite
    TypeEvaluation.Excellent, // capaciteTravail
    TypeEvaluation.Excellent, // adaptation
    TypeEvaluation.Excellent, // communication
    TypeEvaluation.Excellent, // expression
    TypeEvaluation.Excellent, // volonteProgression
    TypeEvaluation.Excellent, // remarque
    TypeEvaluation.Excellent, // interetAtivite
    TypeEvaluation.Excellent, // attentivite
    TypeEvaluation.Excellent, // capabilite
    TypeEvaluation.Excellent, // realisationTravail
    'signature',        // signature
    'remarqueEncadrant', // remarqueEncadrant
    AvisFinal.StageConcluant, // avisFinal
    0        ,
    null,
    null
    
);


  id = 0;
  isEditMode: boolean = false;
 
  typesEvaluation: string[] = Object.values(TypeEvaluation); // Définition de typesEvaluation
  avisFinal: string[] = Object.values(AvisFinal); // Définition de typesEvaluation

  constructor(
    private formBuilder: FormBuilder,
    private evaluationService: EvaluationService,
    private router: Router,
    private route: ActivatedRoute,
  ) { 

  }

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    this.isEditMode = this.route.snapshot.params.hasOwnProperty('id');
    this.FormEvaluation = this.formBuilder.group({
      motivation: ['', Validators.required],
      espritInitiative: ['', Validators.required],
      evolution: ['', Validators.required],
      responsabilite: ['', Validators.required],
      capaciteTravail: ['', Validators.required],
      adaptation: ['', Validators.required],
      communication: ['', Validators.required],
      expression: ['', Validators.required],
      volonteProgression: ['', Validators.required],
      remarque: ['', Validators.required],
      interetAtivite: ['', Validators.required],
      attentivite: ['', Validators.required],
      capabilite: ['', Validators.required],
      realisationTravail: ['', Validators.required],
      signature: ['', Validators.required],
      remarqueEncadrant: ['', Validators.required],
      avisFinal: ['', Validators.required],
      moyenne: ['', Validators.required],
      
    });


    
  }

  getButtonLabel(): string {
    return this.isEditMode ? 'Modifier' : 'Add';
   //  return 'Ajouter';
  }
  submitForm() {
    if (this.FormEvaluation.valid) {
      if (!this.isEditMode) {
        this.evaluationService.addEvaluation(this.evaluation).subscribe(() => {
          alert('Evaluation ajoutée avec succès');
          this.router.navigate(['/backoffice/evaluation']);
        });
      } else {
        this.evaluationService.updateEvaluation(this.evaluation).subscribe(() => {
          alert('Evaluation mise à jour avec succès');
          this.router.navigate(['/backoffice/evaluation']);
        });
      }
    } else {
      alert('Veuillez remplir tous les champs du formulaire');
    }
  }

}
