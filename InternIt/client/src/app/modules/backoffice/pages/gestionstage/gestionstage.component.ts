import { Component, OnInit } from '@angular/core';
import { Stage } from 'src/app/models/stage.model'; 
import { StageService } from 'src/app/services/stage/stage.service';


@Component({
  selector: 'app-gestionstage',
  templateUrl: './gestionstage.component.html',
  styleUrls: ['./gestionstage.component.css']
})
export class GestionstageComponent implements OnInit {
  
  stages: Stage[] = [];
  constructor(private stageservice: StageService){}

  ngOnInit(): void {
    this.stageservice.getStagess().subscribe({
      next: (data) => (this.stages= data as Stage[]),
      error: (err) => console.log(err),
    });
  
  }
  
  loadjournal(): void {
    this.stageservice.getStages().subscribe(
      (AllStages: Stage[]) => {
        this.stages = AllStages;
      },
      (error) => {
        console.error('Error loading users:', error);
      }
    );
  }
  delete(id: number) {
    this.stageservice.deleteUser(id).subscribe({
      next: () => {
        this.stages = this.stages.filter((res) => res.idStage !== id);
       
      },
    });
  }

  confirmDelete(idStage: number) {
    if (window.confirm('Voulez-vous vraiment supprimer votre stage ?')) {
      this.delete(idStage);
    }
  }


}
