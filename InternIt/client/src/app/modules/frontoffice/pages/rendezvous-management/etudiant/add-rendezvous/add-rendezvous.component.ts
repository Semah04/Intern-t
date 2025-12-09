import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Rendezvous } from 'src/app/models/rendezvous.model';
import { RendezvousService } from 'src/app/services/rendezvous/rendezvous.service';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-add-rendezvous',
  templateUrl: './add-rendezvous.component.html',
  styleUrls: ['./add-rendezvous.component.css']
})
export class AddRendezvousComponent {

  addRdvForm!: FormGroup;
  formbuilder:any;
  participants: string[] = [];
  selectedParticipants: string[] = [];

  constructor(private rendezvousService:RendezvousService, private router:Router, private formBuilder:FormBuilder, private userService: UserService) {}

  ngOnInit() {
    // Fetch all user emails from backend API
    this.userService.getAllUsersEmails().subscribe(
      (emails: string[]) => {
        this.participants = emails;
      },
      (error) => {
        console.error('Error fetching user emails:', error);
      }
    );

    // this.addRdvForm= new FormGroup({
    //   title: new FormControl('',[Validators.required,Validators.minLength(3)]),
    //   description: new FormControl('',[Validators.required,Validators.minLength(3)]),
    //   location: new FormControl('',[Validators.required,Validators.minLength(3)]),
    //   startDate: new FormControl('',[Validators.required]),
    //   startTime: new FormControl('',[Validators.required]),
    //   endDate: new FormControl('',[Validators.required]),
    //   endTime: new FormControl('',[Validators.required]),
    //   participants: new FormControl('',[Validators.required]),
    //   status: new FormControl('',[Validators.required]),
    //   reminder: new FormControl('',[Validators.required]),
    //   // dateReclamation: new FormControl(new Date().toISOString())
    // });
    this.addRdvForm = this.formBuilder.group({
      title: new FormControl('',[Validators.required,Validators.minLength(3)]),
      description: new FormControl('',[Validators.required,Validators.minLength(3)]),
      location: new FormControl('',[Validators.required,Validators.minLength(3)]),
      participants: new FormControl('',[Validators.required]),
      status: new FormControl('',[Validators.required]),
      reminder: new FormControl('',[Validators.required]),
      // dateReclamation: new FormControl(new Date().toISOString())
      startDate: ['', [Validators.required]],
      startTime: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
      endTime: ['', [Validators.required]]
    }, {
      validators: this.endDateAfterStartDateValidator('startDate', 'startTime', 'endDate', 'endTime')
    });
  }
  
  // Custom validator function
  endDateAfterStartDateValidator(startControlName: string, startTimeControlName: string, endControlName: string, endTimeControlName: string): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const startControl = control.get(startControlName);
      const startTimeControl = control.get(startTimeControlName);
      const endControl = control.get(endControlName);
      const endTimeControl = control.get(endTimeControlName);

      if (startControl && startTimeControl && endControl && endTimeControl && startControl.value && startTimeControl.value && endControl.value && endTimeControl.value) {
        const startDate = new Date(startControl.value + 'T' + startTimeControl.value);
        const endDate = new Date(endControl.value + 'T' + endTimeControl.value);

        // Check if end date is before start date
        if (endDate < startDate) {
          return { endDateBeforeStartDate: true };
        }

        // Check if end time is before start time on the same day
        if (endDate.getDate() === startDate.getDate() && endDate < startDate) {
          return { endTimeBeforeStartTime: true };
        }
      }

      return null;
    };
  }

  onSubmit() {
    console.log(this.addRdvForm.value);

    if (this.addRdvForm.valid) {
      this.addRdvForm.patchValue({ participants: this.selectedParticipants }); 
      this.rendezvousService.addRendezvous(this.addRdvForm.value)
        .subscribe(response => {
          console.log('Rendezsous added successfully:', response);
          this.router.navigate(['/frontoffice/rendezvous/all']);
          // Optionally, reset the form
        }, error => {
          console.error('Error adding rendezvous:', error);
        });
    }
  }

  reset(){
    this.addRdvForm.reset();
  }

}
