import { Component, OnInit } from '@angular/core';
import { Publication } from 'src/app/models/publication.model'; // Importez le modèle de publication
import { PublicationService } from 'src/app/services/publication/publication.service'; // Importez le service de publication
import { AddpostulationComponent } from './addpostulation/addpostulation/addpostulation.component';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-offre',
  templateUrl: './offre.component.html',
  styleUrls: ['./offre.component.css']
})
export class OffreComponent implements OnInit {
  publications: Publication[] = []; // Variable pour stocker les publications récupérées

  constructor(private publicationService: PublicationService,  private toastr: ToastrService,
    private _dialog: MatDialog) { }

  ngOnInit() {
    this.loadPublications(); // Appel de la méthode pour récupérer les publications lors de l'initialisation du composant
  }

  loadPublications() {
    this.publicationService.getPubs().subscribe(
      (data) => {
        this.publications = data; // Stockez les publications récupérées dans la variable du composant
      },
      (error) => {
        console.error('Error fetching publications:', error);
        // Gérez les erreurs de récupération des publications ici
      }
    );
  }

  openAddPostulation(idPublication: number): void {
    const dialogRef = this._dialog.open(AddpostulationComponent, {
      data: { idPublication: idPublication } 
    });
  }
}
