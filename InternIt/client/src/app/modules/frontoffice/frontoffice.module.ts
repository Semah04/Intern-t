import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FrontofficeRoutingModule } from './frontoffice-routing.module';
import { ActualiteComponent } from './pages/actualite/actualite.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ContentComponent } from './components/content/content.component';
import { SidebarRightComponent } from './components/sidebarRight/sidebarRight.component';
import { ForumComponent } from './pages/Forum/Forum.component';
import { OffreComponent } from './pages/offre/offre.component';
import { EventComponent } from './pages/event/event.component';
import { DocumentComponent } from './pages/document/document.component';
import { ReclamationComponent } from './pages/reclamations-management/reclamation/reclamation.component';
import { AddJournalComponent } from './pages/journal/addJournal/addJournal.component';
import { ListJournalComponent } from './pages/journal/listJournal/listJournal.component';
import { AddpostulationComponent } from './pages/offre/addpostulation/addpostulation/addpostulation.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { ToastrModule } from 'ngx-toastr';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { ReclamationAddComponent } from './pages/reclamations-management/reclamation-add/reclamation-add.component';
import { ReclamationUpdateComponent } from './pages/reclamations-management/reclamation-update/reclamation-update.component';
import { StartPostComponent } from './pages/start-post/start-post.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { CreatePostDialogComponent } from './pages/create-post-dialog/create-post-dialog.component';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { PostComponent } from './pages/actualite/post/post.component';
import { BrowserModule } from '@angular/platform-browser';
import { MatMomentDateModule } from '@angular/material-moment-adapter';
import { AddStageComponent } from './pages/document/add-stage/add-stage.component';
import { EditorModule, TINYMCE_SCRIPT_SRC } from '@tinymce/tinymce-angular';
import { ReclamationDetailsComponent } from './pages/reclamations-management/reclamation-details/reclamation-details.component';
import { ProfilEtudiantComponent } from './pages/gestionUser/profilEtudiant/profilEtudiant.component';
import { ReviewProfilComponent } from './pages/gestionUser/review-profil/review-profil.component';
import { AngularEditorModule } from '@kolkov/angular-editor';
import { LandingPageComponent } from './components/LandingPage/LandingPage.component';
import { Socket } from 'socket.io';
import { AddRendezvousComponent } from './pages/rendezvous-management/etudiant/add-rendezvous/add-rendezvous.component';
import { AllRendezvousComponent } from './pages/rendezvous-management/etudiant/all-rendezvous/all-rendezvous.component';
import { UpdatePasswordComponent } from './pages/gestionUser/updatePassword/updatePassword.component';
import { ResetResponseComponent } from 'src/app/views/reset-response/reset-response.component';








@NgModule({
  declarations: [
    ActualiteComponent,
    NavbarComponent,
    SidebarComponent,
    ContentComponent,
    SidebarRightComponent,
    ForumComponent,
    OffreComponent,
    EventComponent,
    DocumentComponent,
    ReclamationComponent,
    ReclamationAddComponent,
    ReclamationUpdateComponent,
    AddJournalComponent,
    ListJournalComponent,
    AddpostulationComponent,
    StartPostComponent,
    CreatePostDialogComponent,
    PostComponent,
    ReclamationDetailsComponent,
    CreatePostDialogComponent,
    ProfilEtudiantComponent,
    ReviewProfilComponent,
    CreatePostDialogComponent,
    CreatePostDialogComponent,
    AddStageComponent,
    ReclamationDetailsComponent,
    CreatePostDialogComponent,
    LandingPageComponent,
    SidebarComponent,
    AddRendezvousComponent,
    AllRendezvousComponent,
    UpdatePasswordComponent,
    ResetResponseComponent
  ],
  imports: [
    CommonModule,
    FrontofficeRoutingModule,
    FormsModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    RouterModule,
    MatSnackBarModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    MatSelectModule,
    ToastrModule.forRoot(),
    MatDatepickerModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatDividerModule,
    MatIconModule,
    MatDialogModule,
    FormsModule,
    MatCardModule,
    MatMenuModule,

    MatTabsModule,
    MatMomentDateModule,
    MatDatepickerModule,

    ReactiveFormsModule,
    EditorModule,
    AngularEditorModule,
    FormsModule 
    

   

  ],
  providers: [
    { provide: TINYMCE_SCRIPT_SRC, useValue: 'tinymce/tinymce.min.js' },
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class FrontofficeModule {}
