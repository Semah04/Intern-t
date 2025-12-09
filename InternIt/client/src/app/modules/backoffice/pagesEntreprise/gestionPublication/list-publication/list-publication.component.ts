import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { Publication } from 'src/app/models/publication.model';
import { PublicationService } from 'src/app/services/publication/publication.service';
import { AddPublicationComponent } from '../addPublication/addPublication.component';
import { ModifPublicationComponent } from '../modif-publication/modif-publication.component';

@Component({
  selector: 'app-list-publication',
  templateUrl: './list-publication.component.html',
  styleUrls: ['./list-publication.component.css']
})
export class ListPublicationComponent implements OnInit {
  list: Publication[] = [];
  searchQuery: string = '';
  exportType: string = '';
  originalList: Publication[] = [];

  constructor(
    private pubS: PublicationService,
    private toastr: ToastrService,
    private _dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadPubs();
  }

  loadPubs(): void {
    if (this.searchQuery.trim() !== '') {
      // If search query is not empty, filter the list based on the query
      this.pubS.getPubs().subscribe((data) => {
        this.list = data.filter((publication) => {
          // Customize this condition based on your search requirements
          return (
            publication.idPublication.toString().includes(this.searchQuery) ||
            publication.titrePublication.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            publication.descriptionPublication.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            publication.nbrPlace.toString().includes(this.searchQuery) ||
            publication.Datefin.toString().includes(this.searchQuery) ||
            publication.status.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            publication.datecreation.toString().includes(this.searchQuery) ||
            publication.entreprise.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            publication.typeoffre.toLowerCase().includes(this.searchQuery.toLowerCase())
          );
        });
      });
    } else {
      // If search query is empty, retrieve the entire list
      this.pubS.getPubs().subscribe((data) => {
        this.list = data;
        console.log(data);
      });
    }
  }
  

  openAddEditPublicationForm(): void {
    const dialogRef = this._dialog.open(AddPublicationComponent);
    dialogRef.afterClosed().subscribe((data) => {
      if (data) {
        this.loadPubs(); // Reload publications after adding/editing
      }
    });
  }

  onDelete(id: number): void {
    const isConfirmed = window.confirm('Are you sure you want to delete this item?');

    if (isConfirmed) {
      this.pubS.deletePub(id).subscribe(
        () => {
          this.toastr.success('Deleted Successfully');
          this.loadPubs(); // Reload publications after deletion
        },
        (error) => {
          console.error('Error deleting publication:', error);
          this.toastr.error('Failed to delete publication');
        }
      );
    } else {
      console.log('Deletion canceled by user');
    }
  }

  openUpdate(data: any): void {
    const dialogRef = this._dialog.open(ModifPublicationComponent, { data });

    dialogRef.componentInstance.offreUpdated.subscribe(() => {
      this.loadPubs(); // Reload publications after updating
    });
  }
}
