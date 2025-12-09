import { DatePipe } from '@angular/common';
import { Component, NgModule, OnInit } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { Location } from '@angular/common';
import { Reclamation } from 'src/app/models/reclamation.model';
import { ReclamationService } from 'src/app/services/reclamations/reclamation.service';
import { ReponseService } from 'src/app/services/reclamations/reponse.service';

@Component({
  selector: 'app-reclamation-details',
  templateUrl: './reclamation-details.component.html',
  styleUrls: ['./reclamation-details.component.css'],
  providers: [DatePipe]
})
export class ReclamationDetailsComponent implements OnInit {

  idReclamation!: number;
  reclamation: any;
  reclamations: Reclamation[] = [];

  constructor(private route: ActivatedRoute, private reclamationService: ReclamationService, private reponseService: ReponseService, private datePipe: DatePipe, private location: Location) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id !== null) {
      const idReclamation = +id;
      this.reclamationService.getReclamationWithReponse(idReclamation).subscribe(reclamation => {
        reclamation.dateReclamation = this.datePipe.transform(reclamation.dateReclamation, 'dd-MM-yyyy HH:mm');
        this.reclamation = reclamation;
      });
    } else {
      // Handle the case when the 'id' parameter is null
      console.error('Reclamation ID is null');
    }
  }

  getAttachmentUrl(attachment: string): string {
    // Assuming the backend serves static files from the 'upload' folder
    const baseUrl = 'http://localhost:8090/uploads/';
    
    // Extract filename from the attachment path
    const filename = attachment.split('\\').pop()!.split('/').pop()!;
    // console.log("EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE");
    // console.log(baseUrl);
    // console.log(filename);
    
    return baseUrl + filename;
  }

  confirmDelete(idReclamation: number) {
    if (window.confirm('Are you sure you want to delete this reclamation?')) {
      this.deleteReclamation(idReclamation);
    }
  }

  deleteReclamation(idReclamation: number) {
    this.reclamationService.deleteReclamation(idReclamation)
      .subscribe(() => {
        // Remove the deleted reclamation from the local array
        this.reclamations = this.reclamations.filter(reclamation => reclamation.idReclamation !== idReclamation);
        console.log('Reclamation deleted successfully');
        // Redirect to previous page
        this.location.back();
      }, error => {
        console.error('Error deleting reclamation:', error);
      });
  }


}
