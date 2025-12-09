import { Component, OnInit } from '@angular/core';
import { ReclamationService } from 'src/app/services/reclamations/reclamation.service';
import { Reclamation } from 'src/app/models/reclamation.model';


@Component({
  selector: 'app-reclamations-list',
  templateUrl: './reclamations-list.component.html',
  styleUrls: ['./reclamations-list.component.css']
})
export class ReclamationsListComponent implements OnInit {

  reclamations: Reclamation[] = [];
  reclamation: any;

  constructor(private reclamationService : ReclamationService) { }

  ngOnInit(): void {

    this.reclamationService.getAllReclamationsForAdmin().subscribe((data: Reclamation[]) => {
      console.log(data);
      this.reclamations = data;
    });

  }

  getAllReclamations() {
    this.reclamationService.getAllReclamationsForAdmin().subscribe({
      next :  (res : any)=> this.reclamations = res , 
      error : err => console.log("error : ", err)
    })
  }
  
  // deletePost(id : any) {
  //   this.postsService.deletePost(id).subscribe({
  //     next :  (res : any)=> this.getAllPosts() , 
  //     error : err => console.log("error : ", err)
  //   })
  // }

}
