import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UpdatePasswordDto } from 'src/app/models/updatePasswordDto.model';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-updatepassword',
  templateUrl: './updatepassword.component.html',
  styleUrls: ['./updatepassword.component.css']
})
export class UpdatepasswordComponent implements OnInit {

  updatePasswordForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private userService: UserService,
    private toastr: ToastrService
  ) {
    this.updatePasswordForm = this.formBuilder.group({
      oldPassword: ['', Validators.required],
      password: ['', Validators.required],
      passwordRepeat: ['', Validators.required]
    });
  }
  ngOnInit(): void {

  }


  onSubmit() {
    if (this.updatePasswordForm.valid) {
      const updatePasswordDto: UpdatePasswordDto = {
        oldPassword: this.updatePasswordForm.value.oldPassword,
        password: this.updatePasswordForm.value.password,
        passwordRepeat: this.updatePasswordForm.value.passwordRepeat
      };
      this.userService.updatePassword(updatePasswordDto).subscribe(
        (response) => {
          this.toastr.success('Password updated successfully');
        },
        (response) => {
          this.toastr.success(response);
        }
      );
    } else {
      this.toastr.error('Please fill all fields');
    }
  }


}
