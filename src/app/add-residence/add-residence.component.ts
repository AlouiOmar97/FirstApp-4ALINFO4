import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Residence } from '../core/models/residence';
import { LogService } from '../services/log.service';
import { ResidenceService } from '../services/residence.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-residence',
  templateUrl: './add-residence.component.html',
  styleUrls: ['./add-residence.component.css']
})
export class AddResidenceComponent {
  residence: Residence={ id: '', name: '', address: '', image: '../../assets/images/R2.jpg', status: 'Disponible', location: false };
  addResidenceForm!: FormGroup;
  text="hello"
  constructor(private logService: LogService, private residenceService: ResidenceService, private router: Router){}
  ngOnInit(): void {
    this.addResidenceForm = new FormGroup({
      name: new FormControl(this.residence.name , [Validators.required, Validators.minLength(3)]),
      address: new FormControl(this.residence.address, Validators.required),
      image: new FormControl(this.residence.image),
      status: new FormControl(this.residence.status),
      location: new FormControl(this.residence.location)
    });
  }

  get name() { return this.addResidenceForm.get('name'); }
  get address() { return this.addResidenceForm.get('address'); }
  get status() { return this.addResidenceForm.get('status'); }
  get image() { return this.addResidenceForm.get('image'); }
  addResidence(){
    console.log(this.addResidenceForm.value);
    this.logService.warn(this.addResidenceForm.value)
    this.residenceService.addResidence(this.addResidenceForm.value).subscribe((data) => {
      console.log("Residence added successfully:", data);
      this.router.navigateByUrl('/residence');
    });
  }

}
