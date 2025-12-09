import { Component, Inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { Postulation } from 'src/app/models/postulation.model';
import { PostulationService } from 'src/app/services/postulation/postulation.service';

@Component({
  selector: 'app-addpostulation',
  templateUrl: './addpostulation.component.html',
  styleUrls: ['./addpostulation.component.css']
})
export class AddpostulationComponent {
  postulationForm!: FormGroup;
  publicationId: number;

  constructor(
    private postulationService: PostulationService,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private dialogRef: MatDialogRef<AddpostulationComponent>,
    @Inject(MAT_DIALOG_DATA) private data: any
  ) {
    this.publicationId = data.publicationId;
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.postulationForm = this.fb.group({
      cv: ['', Validators.required],
      lettreMotivation: ['', Validators.required],
      publicationId: [this.publicationId] 
    });
  }

  onFormSubmit(): void {
    if (this.postulationForm.valid) {
      const postulation: Postulation = this.postulationForm.value;
      console.log(this.publicationId)
      this.postulationService.addPostulation(postulation, this.publicationId).subscribe({
        next: (data) => {
          this.toastr.success('Postulation added successfully');
          this.dialogRef.close(true);
        },
        error: (error) => {
          console.error('Error adding postulation:', error);
          this.toastr.error('Failed to add postulation');
        }
      });
    } else {
      this.toastr.error('Please fill all required fields correctly');
    }
  }
}
