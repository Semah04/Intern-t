import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import {  User } from 'src/app/models/user.model';
import { UserService } from 'src/app/services/user/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-addUser',
  templateUrl: './addUser.component.html',
  styleUrls: ['./addUser.component.css']
})
export class AddUserComponent implements OnInit {

  FormUser!: FormGroup;

  user: User = new  User(0, '', '', '', '', 0, 0, '', '', new Date(), '', true, [], [], [], [], [], []);



  id = 0;
  isEditMode: boolean = false;

  constructor(
    private formbuilder: FormBuilder,
    private service: UserService,
    private router: Router,
    private activateroute: ActivatedRoute
  ) {}

  ngOnInit(): void {
  this.id = this.activateroute.snapshot.params['id'];
  if (this.activateroute.snapshot.params.hasOwnProperty('id')) {
    this.isEditMode = true;
    this.service.getuserbyid(this.id).subscribe({
      next: (data) => {
        console.log('Received data:', data);
       
        this.FormUser = this.formbuilder.group({
          idUser: [data.idUser],
          nom: [data.nom, [Validators.required, Validators.maxLength(10)]],
          prenom: [data.prenom, [Validators.required]],
          email: [data.email, [Validators.required, Validators.email]],
          identifiant: [data.identifiant,[Validators.required]],
          cin: [data.cin,[Validators.required , Validators.pattern(/^-?(0|[1-9]\d*)?$/),Validators.maxLength(8),Validators.minLength(8)]],
          tel: [data.tel , [Validators.required , Validators.pattern(/^-?(0|[1-9]\d*)?$/),Validators.maxLength(8),Validators.minLength(8)]],
          imageUser: [data.imageUser],
          password: [
            data.password,
            [
              Validators.required,
              Validators.pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/),
            ],
          ],
          dateNaissance: [data.dateNaissance],
          role: [data.role, Validators.required],
          // Ajoutez d'autres champs comme cela est approprié
        });
      },
    });
  } else {
    this.FormUser = this.formbuilder.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      identifiant: ['', [Validators.required, Validators.minLength(5)]],
      cin: ['', [Validators.required, Validators.pattern(/^-?(0|[1-9]\d*)?$/), Validators.maxLength(8), Validators.minLength(8)]],
      tel: ['', [Validators.required, Validators.pattern(/^-?(0|[1-9]\d*)?$/), Validators.maxLength(8), Validators.minLength(8)]],
      imageUser: [''],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/),
        ],
      ],
      dateNaissance: [null, Validators.required],
      role: ['', Validators.required],

      // Ajoutez d'autres champs comme cela est approprié
    });
  }
}
onFileSelected(event: any) {
  if (event.target.files.length > 0) {
    const file = event.target.files[0];
    // Append the file to the FormData
    this.FormUser.patchValue({
      imageUser: file
    });
  }
}

submitForm() {
  if (!this.isEditMode) {
    console.log(this.FormUser?.value);
    // const formData = new FormData();
    // Object.keys(this.FormUser.value).forEach(key => {
    //   if (key === 'imageUser') {
    //     formData.append(key, this.FormUser.value[key], this.FormUser.value[key].name);
    //   } else {
    //     formData.append(key, this.FormUser.value[key]);
    //   }
    // });
    this.service.addUser(this.FormUser?.value).subscribe({
      next: () => {
        alert('Ajouter Avec Succes');
        this.router.navigate(['/backoffice/users']);
      },
    });
  } else {
   
    console.log(this.FormUser?.value);
    this.service.updateUser(this.FormUser?.value).subscribe({
      next: () => {
        alert('Modification Avec Succes');
        this.router.navigate(['/backoffice/users']);
      },
    });
  }
}

getButtonLabel(): string {
  return this.isEditMode ? 'Modifier' : 'Add';
}

get nom() {
  return this.FormUser.controls['nom'];
}
get cin() {
  return this.FormUser.controls['cin'];
}
get tel(){
  return this.FormUser.controls['tel'];
}
get dateNaissance() {
  return this.FormUser.controls['dateNaissance'];

}

get prenom() {
  return this.FormUser.controls['prenom'];
}
get imageUser() {
  return this.FormUser.controls['imageUser'];

}


get identifiant(){
  return this.FormUser.controls['identifiant'];
}

get email() {
  return this.FormUser.controls['email'];
}

get password() {
  return this.FormUser.controls['password'];
}

get role() {
  return this.FormUser.controls['role'];
}

}
