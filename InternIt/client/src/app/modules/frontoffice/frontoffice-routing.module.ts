import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ActualiteComponent } from './pages/actualite/actualite.component';
import { ForumComponent } from './pages/Forum/Forum.component';
import { OffreComponent } from './pages/offre/offre.component';
import { EventComponent } from './pages/event/event.component';
import { DocumentComponent } from './pages/document/document.component';
import { ReclamationComponent } from './pages/reclamations-management/reclamation/reclamation.component';
import { ListJournalComponent } from './pages/journal/listJournal/listJournal.component';
import { AddJournalComponent } from './pages/journal/addJournal/addJournal.component';
import { NotFoundFrontComponent } from './pages/not-found-front/not-found-front.component';

import { AddpostulationComponent } from './pages/offre/addpostulation/addpostulation/addpostulation.component';
import { ReclamationAddComponent } from 'src/app/modules/frontoffice/pages/reclamations-management/reclamation-add/reclamation-add.component';
import { ReclamationUpdateComponent } from './pages/reclamations-management/reclamation-update/reclamation-update.component';
import { AddStageComponent } from './pages/document/add-stage/add-stage.component';
import { ReclamationDetailsComponent } from './pages/reclamations-management/reclamation-details/reclamation-details.component';
import { ProfilEtudiantComponent } from './pages/gestionUser/profilEtudiant/profilEtudiant.component';
import { ReviewProfilComponent } from './pages/gestionUser/review-profil/review-profil.component';

import { UpdatePasswordComponent } from './pages/gestionUser/updatePassword/updatePassword.component';

import { AllRendezvousComponent } from './pages/rendezvous-management/etudiant/all-rendezvous/all-rendezvous.component';
import { AddRendezvousComponent } from './pages/rendezvous-management/etudiant/add-rendezvous/add-rendezvous.component';




const routes: Routes = [
  {path: '', redirectTo: '/frontoffice/LandingPage', pathMatch: 'full'},
  {path: 'actualite' , component: ActualiteComponent},
  {path: 'forum' , component: ForumComponent},
  {path :'offre', component: OffreComponent},
  {path :'addpostulation', component: AddpostulationComponent},
  {path :'event', component: EventComponent},
  {path :'document', component: DocumentComponent},
  {path :'reclamation', component: ReclamationComponent},
  {path :'reclamation/add', component: ReclamationAddComponent},
  {path :'reclamation/update/:id', component: ReclamationUpdateComponent},
  {path :'reclamation/:id', component: ReclamationDetailsComponent},
  {path :'rendezvous/all', component: AllRendezvousComponent},
  {path :'rendezvous/add', component: AddRendezvousComponent},
  {path :'journal', component: ListJournalComponent},
  {path :'journal/add', component: AddJournalComponent},
  //{path :'**', component: NotFoundFrontComponent}

  {path :'profil/:userId', component: ProfilEtudiantComponent},
  {path : "review" , component: ReviewProfilComponent},
  {path : "updatePassword" , component: UpdatePasswordComponent},

  {path :'document/add', component: AddStageComponent},
  {path: 'document/add/:id', component: AddStageComponent},


 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FrontofficeRoutingModule { }
