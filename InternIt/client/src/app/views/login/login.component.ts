import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { JwtService } from 'src/app/services/jwt.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginform !: FormGroup;
  errorMessage: string = '';
  constructor(
    private service: JwtService,
    private formBuilder: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    localStorage.clear();
    this.loginform = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  submitForm() {
    console.log(this.loginform?.value);
    this.service.login(this.loginform.value).subscribe((response) => {
      console.log(response);
      if (response.jwt != null) {
        const jwtToken = response.jwt;
        const helper = new JwtHelperService();
        const decodedToken = helper.decodeToken(jwtToken);
        console.log(decodedToken['role']);
        localStorage.setItem('jwt', jwtToken);
        if (decodedToken['role'] === 'Admin' || decodedToken['role'] === 'Adjoint') {
          this.router.navigate(['/backoffice/dashboard']);
        } else if (decodedToken['role'] === 'Etudiant') {
          this.router.navigate(['/frontoffice/actualite']);
        } else if (decodedToken['role'] === 'EncadrantEntreprise' || decodedToken['role'] === 'RhEntreprise') {
          this.router.navigate(['/backoffice/entreprise/dashboard']);
        }
      }else {
        this.errorMessage = 'Invalid credentials'; // Message d'erreur si les informations d'identification sont invalides
      }
    },
    (error) => {
      console.error(error);
      if (error.error === 'Your account is banned. Please contact support for assistance.') {
        this.errorMessage = error.error; // Message d'erreur pour compte interdit
      } else if (error.error === 'Incorrect email or password.') {
        this.errorMessage = error.error; // Message d'erreur pour email ou mot de passe incorrect
      } else {
        this.errorMessage = 'Your account is banned. Please contact support for assistance.'; // Message d'erreur pour les autres erreurs
      }
    }
  );

  }
}
