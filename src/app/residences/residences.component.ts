import { Component } from '@angular/core';
import { Residence } from '../core/models/residence';

@Component({
  selector: 'app-residences',
  templateUrl: './residences.component.html',
  styleUrls: ['./residences.component.css']
})
export class ResidencesComponent {
favoriteListed:Residence[]=[];
search:string="";
listResidences:Residence[]=[
{id:1,"name": "El fel","address":"Borj Cedria",
"image":"../../assets/images/R1.jpg", status: "Disponible" , location: false },
{id:2,"name": "El yasmine",
"address":"Ezzahra","image":"../../assets/images/R2.jpg", status:
"Disponible"  , location: false },
{id:3,"name": "El Arij",
"address":"Rades","image":"../../assets/images/R3.jpg", status:
"Vendu" , location: false },
{id:4,"name": "El Anber","address":"inconnu",
"image":"../../assets/images/R4.jpg", status: "En Construction" , location: false }
];

showLocation(residence: Residence) {
  this.listResidences.find(r => r.id === residence.id)!.location = true;
  this.listResidences.find(r => r.address == "inconnu")!.location = false;
  if (residence.address == "inconnu") {
    alert("Location not available");
  }
}

addToFavorites(residence: Residence) {
  residence.favorite = true;
  this.favoriteListed.push(residence);
}



}
