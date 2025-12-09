import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReclamationService } from 'src/app/services/reclamations/reclamation.service';
import { Reclamation } from 'src/app/models/reclamation.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Route, Router } from '@angular/router';


@Component({
  selector: 'app-reclamation-update',
  templateUrl: './reclamation-update.component.html',
  styleUrls: ['./reclamation-update.component.css']
})
export class ReclamationUpdateComponent implements OnInit {

  idReclamation!: number;
  updateReclamationForm!: FormGroup;
  selectedTag: string = '';
  reclamation: any = {};
  reclamations: Reclamation[] = [];

  constructor(private route: ActivatedRoute, private router:Router, private formBuilder: FormBuilder, private reclamationService: ReclamationService) { }


  ngOnInit() {
    this.selectedTag = this.route.snapshot.paramMap.get('tag') || '';
    this.idReclamation = +this.route.snapshot.paramMap.get('id')! || 0;
    console.log("zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz");
    console.log(this.selectedTag);
    this.reclamationService.getReclamation(this.idReclamation).subscribe(reclamation => {
      const selectedTag = reclamation.tag || ''; // Extract tag field from reclamation data
      // Initialize the form with the selected tag value
      this.updateReclamationForm = this.formBuilder.group({
        tag: [selectedTag, Validators.required], // Set selected tag as default value
        titreReclamation: ['',[Validators.required,Validators.minLength(3)]],
        contenuReclamation: ['',[Validators.required,Validators.minLength(3)]],
        dateReclamation: [''],
        attachement: [''],
      });
    });

    this.updateReclamationForm = this.formBuilder.group({
      titreReclamation: ['',[Validators.required,Validators.minLength(3)]],
      contenuReclamation: [''],
      dateReclamation: [''],
      attachement: [''],
      tag: [this.selectedTag, Validators.required]
    });

    this.route.params.subscribe(params => {
      this.idReclamation = +params['id'];
      this.fetchReclamationData(this.idReclamation);
    });
  }
  fetchReclamationData(idReclamation: number) {
    this.reclamationService.getReclamation(idReclamation)
      .subscribe(reclamation => {
        this.updateReclamationForm.patchValue({
          titreReclamation: reclamation.titreReclamation,
          contenuReclamation: reclamation.contenuReclamation,
          dateReclamation: reclamation.dateReclamation,
          attachement: reclamation.attachement,
        });
      });
  }

  onSubmit() {
    if (this.updateReclamationForm.valid) {
      // Collect updated reclamation data from the form
      const updatedReclamation = this.updateReclamationForm.value;
      console.log("eeeeeeeeeeeeeeee");
      console.log(updatedReclamation);

      // Send PUT request to update the reclamation
      this.reclamationService.updateReclamation(this.idReclamation, updatedReclamation)
        .subscribe({
          next: (value: Reclamation) => {
            console.log('Reclamation updated successfully');
            this.router.navigate(['/frontoffice/reclamation']);
            
            // Optionally, navigate to a success page or display a success message
          },
          error: (error: any) => {
            console.error('Error updating reclamation:', error);
            // Optionally, display an error message to the user
          }
        });
    }
  }

}
