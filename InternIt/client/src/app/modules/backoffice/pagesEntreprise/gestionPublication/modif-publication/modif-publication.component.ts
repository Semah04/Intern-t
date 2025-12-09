import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { Publication, Status } from 'src/app/models/publication.model';
import { PublicationService } from 'src/app/services/publication/publication.service';

@Component({
  selector: 'app-modif-publication',
  templateUrl: './modif-publication.component.html',
  styleUrls: ['./modif-publication.component.css']
})
export class ModifPublicationComponent implements OnInit {
  @Output() offreUpdated: EventEmitter<any> = new EventEmitter<any>();
  modifForm!: FormGroup;
  publication!: Publication;
  statusOptions: string[] = Object.values(Status);

  constructor(
    private fb: FormBuilder,
    private pubService: PublicationService,
    private toastr: ToastrService,
    private dialogRef: MatDialogRef<ModifPublicationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Publication
  ) {}

  ngOnInit(): void {
    this.publication = this.data;
    this.initializeForm();
  }

  initializeForm(): void {
    this.modifForm = this.fb.group({
      idPublication: [this.publication.idPublication, Validators.required],
      titrePublication: [this.publication.titrePublication, Validators.required],
      descriptionPublication: [this.publication.descriptionPublication, Validators.required],
      nbrPlace: [this.publication.nbrPlace, Validators.required],
      Datefin: [this.publication.Datefin, Validators.required],
      status: [this.publication.status, Validators.required],
      entreprise: [this.publication.entreprise, Validators.required],
      typeoffre: [this.publication.typeoffre, Validators.required]
    });
  }

  onSubmit(): void {
    if (this.modifForm.valid) {
      const publication: Publication = {
        idPublication: this.modifForm.value.idPublication,
        titrePublication: this.modifForm.value.titrePublication,
        descriptionPublication: this.modifForm.value.descriptionPublication,
        nbrPlace: this.modifForm.value.nbrPlace,
        Datefin: this.modifForm.value.Datefin,
        status: this.modifForm.value.status,
        entreprise: this.modifForm.value.entreprise,
        typeoffre: this.modifForm.value.typeoffre,
        datecreation: new Date(),
        postulations: []
      };

      this.pubService.updatePub(publication).subscribe(
        (data) => {
          this.toastr.success('Publication updated successfully');
          this.offreUpdated.emit();
          this.dialogRef.close(true);
        },
        (error) => {
          console.error('Error updating publication:', error);
          this.toastr.error('Failed to update publication');
        }
      );
    } else {
      this.toastr.error('Please fill all required fields correctly');
    }
  }
}
