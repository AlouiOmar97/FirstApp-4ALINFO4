import { Component } from '@angular/core';
import { Apartment } from '../core/models/apartment';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-add-apartment',
  templateUrl: './add-apartment.component.html',
  styleUrls: ['./add-apartment.component.css']
})
export class AddApartmentComponent {
  apartment: Apartment={ 
    id: 0,
    apartNum: 0,
    floorNum: 0,
    surface: 0,
    terrace: false,
    surfaceterrace: 0,
    category: '',
    ResidenceId: 0
  };
  addApartmentForm: FormGroup;

  ngOnInit(): void {
    this.addApartmentForm = new FormGroup({
      apartNum: new FormControl(this.apartment.apartNum),
      floorNum: new FormControl(this.apartment.floorNum),
      surface: new FormControl(this.apartment.surface),
      terrace: new FormControl(this.apartment.terrace),
      surfaceterrace: new FormControl(this.apartment.surfaceterrace),
      category: new FormControl(this.apartment.category),
      ResidenceId: new FormControl(this.apartment.ResidenceId)
    });
  }

  addApartment(){
    console.log(this.addApartmentForm.value);
  }

}
