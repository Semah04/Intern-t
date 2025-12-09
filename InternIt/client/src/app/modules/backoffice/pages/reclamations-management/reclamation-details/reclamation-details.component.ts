import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Reclamation } from 'src/app/models/reclamation.model';
import { ReclamationService } from 'src/app/services/reclamations/reclamation.service';

@Component({
  selector: 'app-reclamation-details',
  templateUrl: './reclamation-details.component.html',
  styleUrls: ['./reclamation-details.component.css']
})
export class ReclamationDetailsComponent implements OnInit {

  // idReclamation!: number;
  // updateReclamationForm!: FormGroup;
  // reclamation: any = {};
  // reclamations: Reclamation[] = [];
  reclamation!: Reclamation;

  constructor(private route: ActivatedRoute, private formBuilder: FormBuilder, private reclamationService: ReclamationService) { }

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam !== null) {
      const id = +idParam;
      if (!isNaN(id)) {
        this.reclamationService.getReclamation(id)
          .subscribe(reclamation => this.reclamation = reclamation);
      } else {
        console.error('Invalid ID:', idParam);
        // Handle the error accordingly, e.g., redirect to an error page or display a message to the user.
      }
    } else {
      console.error('No ID found in the route parameters.');
      // Handle the error accordingly, e.g., redirect to an error page or display a message to the user.
    }
  }
  // ngOnInit() {
  //   this.updateReclamationForm = this.formBuilder.group({
  //     title: [''],
  //     content: [''],
  //     attachement: [''],
  //   });

  //   this.route.params.subscribe(params => {
  //     this.idReclamation = +params['id'];
  //     this.fetchReclamationData(this.idReclamation);
  //   });
  // }

  // fetchReclamationData(idReclamation: number) {
  //   this.reclamationService.getReclamation(idReclamation)
  //     .subscribe(reclamation => {
  //       this.updateReclamationForm.patchValue({
  //         title: reclamation.titreReclamation,
  //         content: reclamation.contenuReclamation,
  //         attachement: reclamation.attachement,
  //       });
  //     });
  // }

  onSubmit() {
    // Handle form submission
  }

}
