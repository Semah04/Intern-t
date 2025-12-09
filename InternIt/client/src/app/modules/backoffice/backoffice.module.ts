import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BackofficeRoutingModule } from './backoffice-routing.module';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { BackheaderComponent } from './components/backheader/backheader.component';
import { BackfooterComponent } from './components/backfooter/backfooter.component';
import { SidebarComponent } from './components/Sidebar/Sidebar.component';
import { AddUserComponent } from './pages/gestionUser/addUser/addUser.component';
import { DashboardDocumentComponent } from './pages/dashboard-document/dashboard-document.component';
import { DashboardOffreComponent } from './pages/dashboard-offre/dashboard-offre.component';
import { DashboardUsersComponent } from './pages/gestionUser/dashboard-users/dashboard-users.component';
import { ForumComponent } from './pages/Forum/Forum.component';
import { AddForumComponent } from './pages/add-forum/add-forum.component';
import { DashboardEntrepriseComponent } from './pagesEntreprise/dashboard-entreprise/dashboard-entreprise.component';
import { FooterComponent } from './componentsEntreprise/footer/footer.component';
import { HeaderComponent } from './componentsEntreprise/header/header.component';
import { SidebarEnrepriseComponent } from './componentsEntreprise/sidebarEnreprise/sidebarEnreprise.component';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';
import { ProfilUserComponent } from './pages/gestionUser/profilUser/profilUser.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { ListjournalComponent } from './pages/gestionEvaluation/listjournal/listjournal.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

import { AddPublicationComponent } from './pagesEntreprise/gestionPublication/addPublication/addPublication.component';
import { ListPublicationComponent } from './pagesEntreprise/gestionPublication/list-publication/list-publication.component';
import { ModifPublicationComponent } from './pagesEntreprise/gestionPublication/modif-publication/modif-publication.component';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { ToastrModule } from 'ngx-toastr';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { ReclamationsListComponent } from './pages/reclamations-management/reclamations-list/reclamations-list.component';
import { ReclamationDetailsComponent } from './pages/reclamations-management/reclamation-details/reclamation-details.component';
import { GestionstageComponent } from './pages/gestionstage/gestionstage.component';
import { ReponseAddComponent } from './pages/reclamations-management/reponse-add/reponse-add.component';
import { StatisticsComponent } from './pages/reclamations-management/statistics/statistics.component';


import { AddEvaluationComponent } from './pagesEntreprise/gestionEvaluation/add-evaluation/add-evaluation.component';
import { NgChartsModule } from 'ng2-charts';
import { ProfilInfoComponent } from './pages/gestionUser/profilInfo/profilInfo.component';
import { UpdatepasswordComponent } from './pages/gestionUser/updatepassword/updatepassword.component';
import { ReviewProfilComponent } from './pagesEntreprise/UserProfil/ReviewProfil/ReviewProfil.component';
import { UserPasswordComponent } from './pagesEntreprise/UserProfil/userPassword/userPassword.component';
import { UserProfilComponent } from './pagesEntreprise/UserProfil/userProfil/userProfil.component';


@NgModule({
  declarations: [
    DashboardComponent,
    BackheaderComponent,
    BackfooterComponent,
    SidebarComponent,
    AddUserComponent,
    DashboardDocumentComponent,
    DashboardOffreComponent,
    DashboardUsersComponent,
    ForumComponent,
    AddForumComponent,
    DashboardEntrepriseComponent,
    FooterComponent,
    HeaderComponent,
    SidebarEnrepriseComponent,
    ProfilUserComponent,
    ListjournalComponent,
    NotFoundComponent,
    AddPublicationComponent,
    ListPublicationComponent,
    ModifPublicationComponent,
    GestionstageComponent,
    ReponseAddComponent,
    ReclamationsListComponent,
    ReclamationDetailsComponent,
    ReponseAddComponent,
    StatisticsComponent,
    AddEvaluationComponent,
    ProfilInfoComponent,
    UpdatepasswordComponent,
    ReviewProfilComponent,
    UserPasswordComponent,
    UserProfilComponent
      ],
  imports: [
    CommonModule,
    BackofficeRoutingModule, 
    FormsModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    RouterModule,
    MatPaginatorModule,
    MatSnackBarModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    MatSelectModule,
    ToastrModule.forRoot(),
    MatPaginatorModule,
    MatDatepickerModule,
    MatButtonModule,
    NgChartsModule,
    // NgxChartsModule   
    
  ],

   
  providers: [],
  bootstrap: [StatisticsComponent]

  

})
export class BackofficeModule { }
