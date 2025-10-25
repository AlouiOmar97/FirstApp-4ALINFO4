import { Component } from '@angular/core';
import { Plant } from '../core/models/plant';
import { Form, FormControl, FormGroup, Validators } from '@angular/forms';
import { PlantService } from '../services/plant.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-plant',
  templateUrl: './add-plant.component.html',
  styleUrls: ['./add-plant.component.css']
})
export class AddPlantComponent {
 plant: Plant = {
  id: '',
  name: '',
  species: '',
  description: '',
  addedDate: '',
  wateringStatus: 'À arroser'
 };
 addPlantForm!: FormGroup;
 
 constructor(private plantService: PlantService, private router: Router) {}

 ngOnInit() {
  this.addPlantForm = new FormGroup({
    name: new FormControl(this.plant.name, [Validators.required]),
    species: new FormControl(this.plant.species, [Validators.required]),
    description: new FormControl(this.plant.description, [Validators.required, Validators.minLength(10)]),
    addedDate: new FormControl(this.plant.addedDate, [Validators.required]),
    wateringStatus: new FormControl(this.plant.wateringStatus, [Validators.required]),
  });
 }

 get name() {return this.addPlantForm.get('name');}
 get species() {return this.addPlantForm.get('species');}
 get description() {return this.addPlantForm.get('description');}
 get addedDate() {return this.addPlantForm.get('addedDate');}
 get wateringStatus() {return this.addPlantForm.get('wateringStatus');}


 addPlant(){
  console.log(this.addPlantForm.value);
  this.plantService.addPlant(this.addPlantForm.value).subscribe((data)=>{
    console.log("Plant added successfully", data);
    this.router.navigate(['/plant']);
  });

 }
}
