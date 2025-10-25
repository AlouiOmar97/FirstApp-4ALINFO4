import { Component } from '@angular/core';
import { Apartment } from '../core/models/apartment';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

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
  constructor(private activatedRoute: ActivatedRoute){}
  ngOnInit(): void {
    this.apartment.ResidenceId = this.activatedRoute.snapshot.params['id']
    this.addApartmentForm = new FormGroup({
      apartNum: new FormControl(this.apartment.apartNum, Validators.required),
      floorNum: new FormControl(this.apartment.floorNum, Validators.required),
      surface: new FormControl(this.apartment.surface, Validators.required),
      terrace: new FormControl(this.apartment.terrace, Validators.required),
      surfaceterrace: new FormControl(this.apartment.surfaceterrace, Validators.required),
      category: new FormControl(this.apartment.category, Validators.required),
      ResidenceId: new FormControl(this.apartment.ResidenceId, Validators.required)
    });
  }

  get apartNum(){ return this.addApartmentForm.get('apartNum')}
  get floorNum(){ return this.addApartmentForm.get('floorNum')}
  get surface(){ return this.addApartmentForm.get('surface')}
  get terrace(){ return this.addApartmentForm.get('terrace')}
  get surfaceterrace(){ return this.addApartmentForm.get('surfaceterrace')}
  get category(){ return this.addApartmentForm.get('category')}
  get ResidenceId(){ return this.addApartmentForm.get('ResidenceId')}
  

  addApartment(){
    console.log(this.addApartmentForm.value);
  }

}
