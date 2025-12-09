import { Component, OnInit } from '@angular/core';
import { Journal } from 'src/app/models/journal.model';
import { JournalService } from 'src/app/services/evaluation/journal.service';

@Component({
  selector: 'app-listjournal',
  templateUrl: './listjournal.component.html',
  styleUrls: ['./listjournal.component.css']
})
export class ListjournalComponent implements OnInit {
  alljournal: Journal[] = [];
  totalItems!: number;
  constructor(private journalService: JournalService) { }

  ngOnInit(): void {
    this.journalService.getAlljournal().subscribe({
      next: (data) => (this.alljournal = data as Journal[]),
      error: (err) => console.log(err),
    });
  }

  loadjournal(): void {
    this.journalService.getAlljournal().subscribe(
      (alljournal: Journal[]) => {
        this.alljournal = alljournal;
      },
      (error) => {
        console.error('Error loading users:', error);
      }
    );
  }

  delete(id: number) {
    this.journalService.deleteJournal(id).subscribe({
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

}
