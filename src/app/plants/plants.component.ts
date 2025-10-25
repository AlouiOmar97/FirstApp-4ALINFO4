import { Component } from '@angular/core';
import { PlantService } from '../services/plant.service';
import { Plant } from '../core/models/plant';

@Component({
  selector: 'app-plants',
  templateUrl: './plants.component.html',
  styleUrls: ['./plants.component.css']
})
export class PlantsComponent {
  plantsList!: Plant[];
  latestAddedPlant!: Plant;

  constructor(private plantService: PlantService) { }

  ngOnInit() {
    this.plantService.findAllPlants().subscribe((data) => {
      this.plantsList = data;
      this.latestAddedPlant = this.plantsList[this.plantsList.length - 1];
      /*const sortedPlants = [...this.plantsList].sort((a, b) => {
        return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime();
      });
      this.latestAddedPlant = sortedPlants[0];*/
    })
  }

  deletePlant(id: string) {
    this.plantService.deletePlant(id).subscribe(() => {
      this.plantsList = this.plantsList.filter(plant => plant.id !== id);
    });
  }

  updatePlantStatus(plant: Plant) {
    if (plant.wateringStatus == "À arroser") {
      plant.wateringStatus = "Arrosé";
    } else {
      plant.wateringStatus = "À arroser";
    }
    this.plantService.updatePlant(plant.id, plant).subscribe((data) => {
      console.log("Plant status updated", data);
      this.plantService.findAllPlants().subscribe((data) => {
      this.plantsList = data;
    })
    });
  }

}
