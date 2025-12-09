import { Component, NgModule, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormControl, FormGroup, Validators, FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { ReclamationService } from '../../../../../services/reclamations/reclamation.service';
import { Route, Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { ReponseService } from 'src/app/services/reclamations/reponse.service';


@Component({
  selector: 'app-reponse-add',
  templateUrl: './reponse-add.component.html',
  styleUrls: ['./reponse-add.component.css']
})
export class ReponseAddComponent {

  idReclamation!: number;
  addRepForm!: FormGroup;
  formbuilder:any;
  constructor(private formBuilder:FormBuilder, private reponseService:ReponseService, private reclamationService:ReclamationService, private router:Router, private route: ActivatedRoute){
    // constructor(private fb:FormBuilder, private sP:ProductService, private router:Route){
  }

  ngOnInit(){
    const idParam = this.route.snapshot.paramMap.get('id');
    console.log("eeeeeeeeeeeeeeeeeeeeee");
    console.log(idParam);
    if (idParam !== null) {
      this.idReclamation = +idParam;
      
      // Call the service method and pass the ID
      // this.reclamationService.processDataById(this.idReclamation);
    } else {
      // Handle the case where the ID parameter is not present in the URL
      console.error('ID parameter is null or undefined');
    }

    this.addRepForm= new FormGroup({
      // id:new FormControl(),
      contenuReponse: new FormControl(''),
      // user_id: new FormControl(''),
      dateReponse: new FormControl(new Date().toISOString())

    });
  }
  onSubmit(){
    console.log(this.addRepForm.value);
    console.log("GGGGGGGGGGGGGGGGGGGGGGGGG");
    console.log(this.idReclamation);
    // alert('SUCCES\n\n'+ JSON.stringify(this.addRecForm.value,null,4))
    if (this.addRepForm.valid) {
      this.reponseService.addReponse(this.addRepForm.value, this.idReclamation)
        .subscribe(response => {
          console.log('Reponse added successfully:', response);
          this.router.navigate(['/backoffice/reclamations']);
          // Optionally, reset the form
        }, error => {
          console.error('Error adding reponse:', error);
        });
    }
  }
  reset(){
    this.addRepForm.reset();
  }

  ajouter() {
    // this.sP.addProduct(this.addRecForm.value);
    this.router.navigateByUrl("/product");
  }

  // add() {
  //   this.cons.addProduct(this.addRecForm.value).subscribe({
  //     next:() => this.router.navigateByUrl('product'),
  //     error: (error) => console.log('error add')
  //   })
  // }

}
