import { Component, OnInit } from '@angular/core';
import { Journal } from 'src/app/models/journal.model';
import { JournalService } from 'src/app/services/evaluation/journal.service';
import * as pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;




@Component({
  selector: 'app-listJournal',
  templateUrl: './listJournal.component.html',
  styleUrls: ['./listJournal.component.css']
})
export class ListJournalComponent implements OnInit {
  alljournal: Journal[] = [];
  editedJournal: Journal | null = null;
  totalItems!: number;
  
  
  constructor(private  journalservice : JournalService) { }
  getAlljournal() {
    this.journalservice.getAlljournal().subscribe({
      next :  (res : any)=> this.alljournal = res , 
      error : err => console.log("error : ", err)
    })
  }
  ngOnInit() {
    this.getAlljournal()
  }
  editJournal(journal: Journal) {
    this.editedJournal = journal; // Mettre à jour editedJournal avec la tâche en cours d'édition
    // Autres actions d'édition de la tâche
  }
  delete(id: number) {
    this.journalservice.deleteJournal(id).subscribe({
      next: () => {
        this.alljournal = this.alljournal.filter((res) => res.idJournal !== id);
        this.totalItems = this.alljournal.length; // Mettez à jour le total des éléments après la suppression
      },
    });
  }

  confirmDelete(JournalId: number) {
    if (window.confirm('Are you sure to delete journal ?')) {
      this.delete(JournalId);
    }
  }

  generatePDF() {
    pdfMake.createPdf(this.getDocDefinition()).open();
  }

  //private getDocDefinition() {
   // return {
   //   content: [
    //    { text: 'Sample PDF', fontSize: 16, bold: true },
  //      { text: 'Hello, World!', fontSize: 12 }
   //   ]
   // };
  //}

  private getDocDefinition() {
    const body = this.alljournal.map(journal => [journal.idJournal, journal.dateJournal, journal.tache]);
  
    const content: (string | (string | number)[])[] = [
      'Liste des Journaux',
      ' ',
      ['ID', 'Date', 'Tâche'],
      ...body.map(row => row.map(cell => cell.toString())) // Assurez-vous que toutes les cellules sont de type string
    ];
  
    return {
      content: content
    };
  }
  


  

}
