import { Component, NgModule, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormControl, FormGroup, Validators, FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { ReclamationService } from '../../../../../services/reclamations/reclamation.service';
import { Route, Router } from '@angular/router';


@Component({
  selector: 'app-reclamation-add',
  templateUrl: './reclamation-add.component.html',
  styleUrls: ['./reclamation-add.component.css']
})
export class ReclamationAddComponent {

  addRecForm!: FormGroup;
  formbuilder:any;
  constructor(private formBuilder:FormBuilder, private reclamationService:ReclamationService, private router:Router){
    // constructor(private fb:FormBuilder, private sP:ProductService, private router:Route){
  }

  ngOnInit(){
    this.addRecForm= new FormGroup({
      // id:new FormControl(),
      titreReclamation: new FormControl('',[Validators.required,Validators.minLength(3)]),
      contenuReclamation: new FormControl('',[Validators.required,Validators.minLength(3)]),
      attachment: new FormControl(''),
      tag: new FormControl('',[Validators.required]),
      user_id: new FormControl(''),
      dateReclamation: new FormControl(new Date().toISOString())
    });
  }

  onFileChange(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      const file = target.files[0];
      this.addRecForm.get('attachment')?.setValue(file);
    }
  }

  onSubmit() {
    if (this.addRecForm.valid) {
      const formData = new FormData();
      formData.append('titreReclamation', this.addRecForm.value.titreReclamation);
      formData.append('contenuReclamation', this.addRecForm.value.contenuReclamation);
      formData.append('dateReclamation', this.addRecForm.value.dateReclamation);
      formData.append('tag', this.addRecForm.value.tag);
      formData.append('attachment', this.addRecForm.value.attachment);
  
      this.reclamationService.addReclamation(formData)
        .subscribe(response => {
          console.log('Reclamation added successfully:', response);
          this.router.navigate(['/frontoffice/reclamation']);
          // Optionally, reset the form
        }, error => {
          console.error('Error adding reclamation:', error);
        });
    }
  }

  // onSubmit2(){
  //   console.log(this.addRecForm.value);
  //   // alert('SUCCES\n\n'+ JSON.stringify(this.addRecForm.value,null,4))
  //   if (this.addRecForm.valid) {
  //     this.reclamationService.addReclamation(this.addRecForm.value)
  //       .subscribe(response => {
  //         console.log('Reclamation added successfully:', response);
  //         this.router.navigate(['/frontoffice/reclamation']);
  //         // Optionally, reset the form
  //       }, error => {
  //         console.error('Error adding reclamation:', error);
  //       });
  //   }
  // }

  reset(){
    this.addRecForm.reset();
  }

}
