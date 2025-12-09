import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { min } from 'moment';
import { JwtService } from 'src/app/services/jwt.service';


@Component({
  selector: 'app-singup',
  templateUrl: './singup.component.html',
  styleUrls: ['./singup.component.css']
})
export class SingupComponent implements OnInit {

  registerForm!: FormGroup;
  registrationMessage!: string;

  constructor(private jwtService: JwtService, private fb: FormBuilder,private router: Router) {}

  ngOnInit(): void {
    //   localStorage.clear();
    this.registerForm = this.fb.group<any>(
      {
        nom: ['', [Validators.required,Validators.minLength(2)]],
        prenom: ['', [Validators.required,Validators.minLength(2)]],  
        email: ['', [Validators.required, Validators.email]],
        identifiant: ['', [Validators.required,Validators.minLength(5)]],
        cin: ['', [Validators.required, Validators.pattern(/^-?(0|[1-9]\d*)?$/), Validators.maxLength(8), Validators.minLength(8)]],
        tel: ['', [Validators.required, Validators.pattern(/^-?(0|[1-9]\d*)?$/), Validators.maxLength(8), Validators.minLength(8)]],
        imageUser: [''], // You can add validators if necessary
        password: ['',[Validators.required,Validators.pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/),],],
        dateNaissance: ['', [Validators.required]],
        role: ['', [Validators.required]], 
      }
    );
  }

  
  submitForm(): void {
    console.log(this.registerForm?.value);
    this.jwtService.register(this.registerForm?.value).subscribe((response) => {
      if (response != null) {
        alert('User created successfully. Please check your email for confirmation.');
        this.registrationMessage = 'User created successfully. Please check your email for confirmation.';
      }
     else {
        console.error('Error during signup:');
        alert('Error during signup. Please try again later.')
        this.registrationMessage = 'Error during signup. Please try again later';
      }
  });
  }

  confirmSignup(token: string): void {
    this.jwtService.confirmEmail(token).subscribe((response) => {
      if (response != null) {
        console.log('Email confirmation response:', response);
        this.router.navigate(['/signup-success']);
      } else {
       
        console.error('Error during email confirmation:');
        this.registrationMessage = 'Invalid or expired token.';
      }
     } );
  }


  get nom() {
    return this.registerForm.controls['nom'];
  }

  get prenom() {
    return this.registerForm.controls['prenom'];
  }

  get email() {
    return this.registerForm.controls['email'];
  }

  get identifiant() {
    return this.registerForm.controls['identifiant'];
  }

  get cin() {
    return this.registerForm.controls['cin'];
  }

  get tel() {
    return this.registerForm.controls['tel'];
  }

  get imageUser() {
    return this.registerForm.controls['imageUser'];
  }

  get password() {
    return this.registerForm.controls['password'];
  }

  get dateNaissance() {
    return this.registerForm.controls['dateNaissance'];
  }

  get role() {
    return this.registerForm.controls['role'];
  }

}
