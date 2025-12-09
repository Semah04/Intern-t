import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { Journal } from 'src/app/models/journal.model';
import { JournalService } from 'src/app/services/evaluation/journal.service';


@Component({
  selector: 'app-addJournal',
  templateUrl: './addJournal.component.html',
  styleUrls: ['./addJournal.component.css']
})
export class AddJournalComponent implements OnInit {
  formJournal!: FormGroup;
  journal: Journal = new Journal(0, '', new Date(), null , null);
  isEditMode: boolean = false;
  id: number = 0;
  editorConfig: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: '15rem',
    minHeight: '5rem',
    placeholder: 'Enter text here...',
    translate: 'no',
    defaultParagraphSeparator: 'p',
    defaultFontName: 'Arial'
  };
  

  constructor(
    private formBuilder: FormBuilder,
    private journalService: JournalService,
    private router: Router,
    private route: ActivatedRoute,
   





  ) { 

  }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.isEditMode = this.route.snapshot.params.hasOwnProperty('id');

    this.formJournal = this.formBuilder.group({
      tache: ['', Validators.required],
      dateJournal: [new Date(), Validators.required]
    });

   
  }
  

  submitForm() {
    if (this.formJournal.valid) {
      this.journal.tache = this.formJournal.value.tache;
      this.journal.dateJournal = this.formJournal.value.dateJournal;

      if (!this.isEditMode) {
        // Ajouter un nouveau journal
        this.journalService.addJournal(this.journal).subscribe(() => {
          alert('Journal ajouté avec succès');
          this.router.navigate(['/frontoffice/journal']);
        });
      } else {
        // Mettre à jour le journal existant
        this.journalService.updateJournal(this.journal).subscribe(() => {
          alert('Journal mis à jour avec succès');
          this.router.navigate(['/frontoffice/journal']);
        });
      }
    } else {
      alert('Veuillez remplir tous les champs du formulaire');
    }
  }

  getButtonLabel(): string {
    return this.isEditMode ? 'Modifier' : 'Ajouter';
  }

  // Getters pour les champs du formulaire
  get tache() { return this.formJournal.get('tache'); }
  get dateJournal() { return this.formJournal.get('dateJournal'); }
}
