import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Duree, Stage, TypeStage } from 'src/app/models/stage.model';
import { User } from 'src/app/models/user.model';
import { StageService } from 'src/app/services/stage/stage.service';

@Component({
  selector: 'app-add-stage',
  templateUrl: './add-stage.component.html',
  styleUrls: ['./add-stage.component.css']
})
export class AddStageComponent {
  FormStage!: FormGroup;

  constructor(private formbuilder: FormBuilder,
    private service: StageService,
    private router: Router,
    private activateroute: ActivatedRoute){}
    stage: Stage = new Stage(
      0,
      TypeStage.StageSocialEtHumaine,
      '',
      '',
      new Date(),
      new Date(),
      Duree.QuatreSemaines,
    
      new  User(0, '', '', '', '', 0, 0, '', '', new Date(), '', true, [], [], [], [], [], []),

      [] as never[]
    );
    
id=0;
isEditMode: boolean = false;


  ngOnInit(): void {
    this.id = this.activateroute.snapshot.params['id'];
  if (this.activateroute.snapshot.params.hasOwnProperty('id')) {
    this.isEditMode = true;
    this.service.GetStageById(this.id).subscribe({
      next: (data) => {
        console.log('Received data:', data);
        this.FormStage = this.formbuilder.group({
          idstage:[data.idStage],
          typeStage: [data.typeStage],
          lieu: [data.lieu],
          nomEntreprise: [data.nomEntreprise],
          dateDebut:[data.dateDebut],
          dateFin:[data.dateFin],
          duree:[data.duree]

        });
      },
    });
    
  }else {
    this.FormStage = this.formbuilder.group({
      idstage:[''],
      typeStage: [TypeStage.StageSocialEtHumaine],
      lieu: ['',[Validators.required,Validators.minLength(2)]],
      nomEntreprise: ['',[Validators.required, Validators.minLength(2)]],
      dateDebut:[null,Validators.required],
      dateFin:[null,Validators.required],
      duree:[Duree.QuatreSemaines]
  });
}
  }
  submitForm() {
      if (this.FormStage.invalid) {
      alert("Remplir le formulaire correctement");
      return; // Ne rien faire si le formulaire est invalide
    }
    if (!this.isEditMode) {
      console.log(this.FormStage?.value);
      this.service.addStageAffectUser(this.FormStage?.value).subscribe({
        next: () => {
          alert('Ajouter Avec Succes');
          this.router.navigate(['/frontoffice/document']);
        },
      });
    } else {
      console.log(this.FormStage?.value);
      this.service.updateStage(this.FormStage?.value).subscribe({
        next: () => {
          alert('Modification Avec Succes');
          this.router.navigate(['/frontoffice/document']); 
        },
      });
    }
  }

  
  getButtonLabel(): string {
    return this.isEditMode ? 'Modifier' : 'Ajouter';
  }
  get typeStage() { return this.FormStage.controls['typeStage']; }
  get lieu() { return this.FormStage.controls['lieu']; }
  get nomEntreprise() { return this.FormStage.controls['nomEntreprise']; }
  get dateDebut() { return this.FormStage.controls['dateDebut']; }
  get dateFin() { return this.FormStage.controls['dateFin']; }
  get duree() { return this.FormStage.controls['duree']; }
 
  updateDuree(): void {
    const typeStage = this.FormStage.value.typeStage;
    
    if (typeStage === TypeStage.StageSocialEtHumaine) {
      this.FormStage.patchValue({ duree: Duree.QuatreSemaines });
    } else if (typeStage === TypeStage.StageImmersionEntreprise) {
      this.FormStage.patchValue({ duree: Duree.SixSemaines });
    } else if (typeStage === TypeStage.StageIngenieur) {
      this.FormStage.patchValue({ duree: Duree.HuiteSemaines });
    }
  }
  
  updateDate(): void {
  const duree = this.FormStage.value.duree;

  if (duree === 'QuatreSemaines') {
    const dateDebut = this.FormStage.value.dateDebut;
    const dateFin = new Date(dateDebut);
    dateFin.setDate(dateFin.getDate() + 28); // Ajouter 4 semaines (28 jours)
    this.FormStage.patchValue({ dateFin: dateFin });
  } else if (duree === 'SixSemaines') {
    const dateDebut = this.FormStage.value.dateDebut;
    const dateFin = new Date(dateDebut);
    dateFin.setDate(dateFin.getDate() + 42); // Ajouter 6 semaines (42 jours)
    this.FormStage.patchValue({ dateFin: dateFin });
  } else if (duree === 'HuiteSemaines') {
    const dateDebut = this.FormStage.value.dateDebut;
    const dateFin = new Date(dateDebut);
    dateFin.setDate(dateFin.getDate() + 56); // Ajouter 8 semaines (56 jours)
    this.FormStage.patchValue({ dateFin: dateFin });
  }
  
}



  
}