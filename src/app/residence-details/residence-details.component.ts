import { Component } from '@angular/core';
import { Residence } from '../core/models/residence';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-residence-details',
  templateUrl: './residence-details.component.html',
  styleUrls: ['./residence-details.component.css']
})
export class ResidenceDetailsComponent {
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

id!:number;
residence: Residence ;
constructor(private activatedRoute: ActivatedRoute, private router: Router) { }
ngOnInit() {
  //console.log(this.activatedRoute.snapshot);
  
  this.id = this.activatedRoute.snapshot.params['id'];
  this.residence = this.listResidences.find(res => res.id == this.id);
  //console.log(this.residence);
  
}

goToList(){
  //this.router.navigate(['/residence']);
  this.router.navigateByUrl('/residence');
}

}
