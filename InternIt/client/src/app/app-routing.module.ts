import { NgModule } from '@angular/core';
import { RouterModule, Routes, CanActivate } from '@angular/router';
import { LoginComponent } from './views/login/login.component';
import { SingupComponent } from './views/singup/singup.component';
import { ResetpasswordComponent } from './views/resetpassword/resetpassword.component';
import { NotFoundComponent } from './modules/backoffice/pages/not-found/not-found.component';
import { SignupSuccessComponent } from './views/signup-success/signup-success.component';
import { AuthguardService } from './guards/authguard.service';
import { ResetResponseComponent } from './views/reset-response/reset-response.component';
import { LandingPageComponent } from './modules/frontoffice/components/LandingPage/LandingPage.component';

const routes: Routes = [
  {path: '', redirectTo: 'login', pathMatch: 'full'},
  {path: 'login' , component: LoginComponent},
  {path: 'signup' , component: SingupComponent},
  {path: 'signup-success' , component: SignupSuccessComponent},
  {path: 'reset' , component: ResetpasswordComponent},
  {path: 'resetresponse' , component: ResetResponseComponent},


  { path: '', component: LandingPageComponent }, // LandingPageComponent as default route

  {
    path: 'backoffice',
    loadChildren: () => import('./modules/backoffice/backoffice.module').then(m => m.BackofficeModule,),
    canActivate: [AuthguardService]
  },
  {
    path: 'frontoffice',
    loadChildren: () => import('./modules/frontoffice/frontoffice.module').then(m => m.FrontofficeModule),
    canActivate: [AuthguardService]
  },

  { path: 'login' , component: LoginComponent },
  { path: 'signup' , component: SingupComponent },
  { path: 'signup-success' , component: SignupSuccessComponent },
  { path: 'reset' , component: ResetpasswordComponent },
  {path: 'resetresponse' , component: ResetResponseComponent},
  { path: '**', component: NotFoundComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }