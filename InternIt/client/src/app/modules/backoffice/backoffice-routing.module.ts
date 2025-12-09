import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { DashboardUsersComponent } from './pages/gestionUser/dashboard-users/dashboard-users.component';
import { AddUserComponent } from './pages/gestionUser/addUser/addUser.component';

import { ForumComponent } from './pages/Forum/Forum.component';
import { AddForumComponent } from './pages/add-forum/add-forum.component';

import { DashboardEntrepriseComponent } from './pagesEntreprise/dashboard-entreprise/dashboard-entreprise.component';
import { AddEvaluationComponent } from './pagesEntreprise/gestionEvaluation/add-evaluation/add-evaluation.component';
import { AddPublicationComponent } from './pagesEntreprise/gestionPublication/addPublication/addPublication.component';
import { AuthguardService } from 'src/app/guards/authguard.service';
import { ProfilUserComponent } from './pages/gestionUser/profilUser/profilUser.component';

import { ListjournalComponent } from './pages/gestionEvaluation/listjournal/listjournal.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { NotFoundFrontComponent } from '../frontoffice/pages/not-found-front/not-found-front.component';

import { ListPublicationComponent } from './pagesEntreprise/gestionPublication/list-publication/list-publication.component';
import { ModifPublicationComponent } from './pagesEntreprise/gestionPublication/modif-publication/modif-publication.component';

import { ReclamationsListComponent } from './pages/reclamations-management/reclamations-list/reclamations-list.component';
import { ReclamationDetailsComponent } from './pages/reclamations-management/reclamation-details/reclamation-details.component';
import { GestionstageComponent } from './pages/gestionstage/gestionstage.component';
import { ReponseAddComponent } from './pages/reclamations-management/reponse-add/reponse-add.component';
import { StatisticsComponent } from './pages/reclamations-management/statistics/statistics.component';
import { ProfilInfoComponent } from './pages/gestionUser/profilInfo/profilInfo.component';
import { UpdatepasswordComponent } from './pages/gestionUser/updatepassword/updatepassword.component';
import { ReviewProfilComponent } from './pagesEntreprise/UserProfil/ReviewProfil/ReviewProfil.component';
import { UserProfilComponent } from './pagesEntreprise/UserProfil/userProfil/userProfil.component';
import { UserPasswordComponent } from './pagesEntreprise/UserProfil/userPassword/userPassword.component';




const routes: Routes = [
  {path: 'dashboard', component: DashboardComponent  },
  {path: 'users', component: DashboardUsersComponent} ,
  {path: 'users/add', component: AddUserComponent},
  {path: 'users/add/:id', component: AddUserComponent},
  {path: 'profil', component: ProfilUserComponent},
  {path: 'infouser', component: ProfilInfoComponent},
  {path: 'password' , component: UpdatepasswordComponent},

  {path: 'forum', component: ForumComponent},
  {path: 'forum/add', component: AddForumComponent},

  {path: 'entreprise/dashboard', component: DashboardEntrepriseComponent},
  {path: 'entreprise/addEvaluation', component: AddEvaluationComponent},
  {path: 'entreprise/addPublication', component: AddPublicationComponent},
  {path: 'entreprise/listPublication', component: ListPublicationComponent},
  {path: 'entreprise/modifPublication/:id', component: ModifPublicationComponent},
  {path: 'entreprise/profil', component: UserProfilComponent},
  {path: 'entreprise/infouser', component: ReviewProfilComponent},
  {path: 'entreprise/password' , component: UserPasswordComponent},

  {path: 'listjournal', component: ListjournalComponent},
  //{path: '**', component: NotFoundComponent},



  {path: 'reclamations', component: ReclamationsListComponent},
  {path: 'reclamations/statistics', component: StatisticsComponent},
  {path: 'reclamations/:id', component: ReclamationDetailsComponent},
  {path: 'gestionstage', component: GestionstageComponent},
  {path: 'reclamations/add-reponse/:id', component: ReponseAddComponent},
];

 

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BackofficeRoutingModule { }
