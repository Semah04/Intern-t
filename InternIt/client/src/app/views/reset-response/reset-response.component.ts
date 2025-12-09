import { Component } from '@angular/core';
import { UserService } from 'src/app/services/user/user.service';


@Component({
  selector: 'app-reset-response',
  templateUrl: './reset-response.component.html',
  styleUrls: ['./reset-response.component.css']
})
export class ResetResponseComponent {
  email: string;
  newPassword: string;
  resetToken: string;
  successMessage: string;
  errorMessage: string;
  constructor(private userService: UserService) {
    this.email = '';
    this.newPassword = '';
    this.resetToken = '';
    this.successMessage = '';
    this.errorMessage = '';
  }
  resetPassword() {
    this.userService.resetPassword(this.email, this.newPassword, this.resetToken).subscribe({
      next: () => {
        console.log('Password reset successfully');
        // Handle success response as needed
      },
      error: (error) => {
        console.error('Error resetting password:', error);
        // Handle error response as needed
      }
    });
  }

}
