import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-resetpassword',
  templateUrl: './resetpassword.component.html',
  styleUrls: ['./resetpassword.component.css']
})
export class ResetpasswordComponent implements OnInit {

  email: string = ''; // Ensure the variable is properly initialized
  successMessage!: string;
  errorMessage!: string;

  constructor(private userService: UserService, private router: Router) { }

  ngOnInit() {
  }
  // Méthode pour demander la réinitialisation de mot de passe
  requestPasswordReset() {
    // this.userService.requestPasswordReset(this.email).subscribe({
    //   next: () => {
    //     console.log('Password reset email sent successfully');
    //     // Handle success response as needed
    //   },
    //   error: (error) => {
    //     console.error('Error sending password reset email:', error);
    //     // Handle error response as needed
    //   }
    // });
    if (this.email.trim()) {
      this.userService.requestPasswordReset(this.email.trim()).subscribe(
        (response) => {
          console.log('Email sent for password reset:', response);
          // Handle success response here
        },
        (error) => {
          console.error('Error requesting password reset:', error);
          // Handle error response here
        }
      );
    } else {
      console.log('Email is required.');
      // Handle case when email is empty
    }
  }

}
