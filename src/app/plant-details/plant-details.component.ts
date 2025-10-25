import { Component } from '@angular/core';
import { Plant } from '../core/models/plant';
import { ActivatedRoute } from '@angular/router';
import { PlantService } from '../services/plant.service';

@Component({
  selector: 'app-plant-details',
  templateUrl: './plant-details.component.html',
  styleUrls: ['./plant-details.component.css']
})
export class PlantDetailsComponent {
  plant!: Plant;
  id: string = '';

  constructor(private activatedRoute: ActivatedRoute, private plantService: PlantService) { }

  ngOnInit() {
    this.id = this.activatedRoute.snapshot.params['id'];
    this.plantService.findPlantById(this.id).subscribe((data) => {
      this.plant = data;
    });
  }

}
