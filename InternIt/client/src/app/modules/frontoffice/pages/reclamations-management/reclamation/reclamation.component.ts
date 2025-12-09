import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Reclamation } from 'src/app/models/reclamation.model';
import { ReclamationService } from '../../../../../services/reclamations/reclamation.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { UserService } from 'src/app/services/user/user.service';
import { User } from 'src/app/models/user.model';


// import { ModalComponent } from '../../../../modal/modal.component';

@Component({
  selector: 'app-reclamation',
  templateUrl: './reclamation.component.html',
  styleUrls: ['./reclamation.component.css']
})
export class ReclamationComponent implements OnInit {
  
  reclamations: Reclamation[] = [];
  user: User = new  User(0, '', '', '', '', 0, 0, '', '', new Date(), '', true, [], [], [], [], [], []);
  // updateForm: FormGroup;
  // constructor() {}
  constructor(private reclamationService: ReclamationService, private formBuilder: FormBuilder, private userService: UserService) {}
  // constructor(public dialog: MatDialog) {}

  ngOnInit(): void {

    // Fetch user's reclamations
    this.reclamationService.getAllReclamations().subscribe((data: Reclamation[]) => {
      console.log(data);
      this.reclamations = data;
    });

    // Get logged user name
    this.userService.getCurrentUser().subscribe({
      next: (data) => (this.user = data as User),
      error: (err) => console.log(err)
    });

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
      }, error => {
        console.error('Error deleting reclamation:', error);
      });
  }

  // openModal(): void {
  //   const dialogRef = this.dialog.open(ModalComponent, {
  //     width: '250px'
  //   });

  //   dialogRef.afterClosed().subscribe(result => {
  //     console.log('The dialog was closed');
  //   });
  // }

}
