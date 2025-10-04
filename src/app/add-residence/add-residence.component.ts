import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Residence } from '../core/models/residence';

@Component({
  selector: 'app-add-residence',
  templateUrl: './add-residence.component.html',
  styleUrls: ['./add-residence.component.css']
})
export class AddResidenceComponent {
  residence: Residence={ id: 0, name: '', address: '', image: '', status: '', location: false };
  addResidenceForm!: FormGroup;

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

  addResidence(){
    console.log(this.addResidenceForm.value);
    
  }

}
