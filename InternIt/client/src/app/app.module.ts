import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BackofficeModule } from './modules/backoffice/backoffice.module';
import { SingupComponent } from './views/singup/singup.component';
import { LoginComponent } from './views/login/login.component';
import { ResetpasswordComponent } from './views/resetpassword/resetpassword.component';
import { HttpClientModule } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EditorModule , TINYMCE_SCRIPT_SRC } from '@tinymce/tinymce-angular';
import { SignupSuccessComponent } from './views/signup-success/signup-success.component';
import { ResetResponseComponent } from './views/reset-response/reset-response.component';




@NgModule({
  declarations: [
    AppComponent,
    SingupComponent,
    LoginComponent,
    ResetpasswordComponent,
    SignupSuccessComponent,
   

  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatDialogModule,
    AppRoutingModule,
    BackofficeModule,
    HttpClientModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatSlideToggleModule,
    ReactiveFormsModule,
    FormsModule,

    

  ],
  providers: [
  ],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule { }
