import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { Publication, Status } from 'src/app/models/publication.model'; // Importer Status depuis le fichier de modèle
import { PublicationService } from 'src/app/services/publication/publication.service';

@Component({
  selector: 'app-addPublication',
  templateUrl: './addPublication.component.html',
  styleUrls: ['./addPublication.component.css']
})
export class AddPublicationComponent implements OnInit {

  pubForm!: FormGroup;
  statusOptions: string[] = Object.values(Status); // Créer un tableau de toutes les valeurs de l'énumération Status

  constructor(
    private pubService: PublicationService,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private dialogRef: MatDialogRef<AddPublicationComponent>
  ) {
    
  }

  ngOnInit(): void {this.pubForm = this.fb.group({
    titrePublication: new FormControl('', Validators.required),
    descriptionPublication: new FormControl('', Validators.required),
    nbrPlace: new FormControl('', [Validators.required, Validators.min(1)]),
    Datefin: new FormControl('', Validators.required),
    status: new FormControl('', Validators.required),
    // Ajout des nouveaux attributs
    entreprise: new FormControl('', Validators.required),
    typeoffre: new FormControl('', Validators.required),
  });}

  onFormSubmit() {
    if (this.pubForm.valid) {
      const currentDate = new Date(); // Obtenir la date actuelle
      const publication: Publication = {
        idPublication: 0,
        titrePublication: this.pubForm.value.titrePublication,
        descriptionPublication: this.pubForm.value.descriptionPublication,
        nbrPlace: this.pubForm.value.nbrPlace,
        Datefin: this.pubForm.value.Datefin,
        status: this.pubForm.value.status as Status, // Utiliser l'énumération Status
        entreprise: this.pubForm.value.entreprise, // Ajout de l'entreprise
        typeoffre: this.pubForm.value.typeoffre, // Ajout du type d'offre
        datecreation: currentDate, // Utilisation de la date actuelle comme date de création
        postulations: []
      };

      this.pubService.addPub(publication).subscribe({
        next: (data) => {
          this.toastr.success('Publication added successfully');
          this.dialogRef.close(true);
        },
        error: (error) => {
          console.error('Error adding publication:', error);
          this.toastr.error('Failed to add publication');
        }
      });      
    } else {
      this.toastr.error('Please fill all required fields correctly');
    }
  }
}
