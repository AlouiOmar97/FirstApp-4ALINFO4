import { Component } from '@angular/core';
import { Residence } from '../core/models/residence';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonService } from '../services/common.service';
import { ResidenceService } from '../services/residence.service';

@Component({
  selector: 'app-residence-details',
  templateUrl: './residence-details.component.html',
  styleUrls: ['./residence-details.component.css']
})
export class ResidenceDetailsComponent {
listResidences:Residence[]=[
{id:'1',"name": "El fel","address":"Borj Cedria",
"image":"../../assets/images/R1.jpg", status: "Disponible" , location: false },
{id:'2',"name": "El yasmine",
"address":"Ezzahra","image":"../../assets/images/R2.jpg", status:
"Disponible"  , location: false },
{id:'3',"name": "El Arij",
"address":"Rades","image":"../../assets/images/R3.jpg", status:
"Vendu" , location: false },
{id:'4',"name": "El Anber","address":"inconnu",
"image":"../../assets/images/R4.jpg", status: "En Construction" , location: false }
];

id!:string;
residence: Residence ;
constructor(private activatedRoute: ActivatedRoute, private router: Router, private commonService: CommonService, private residenceService: ResidenceService) { }


ngOnInit() {
  //console.log(this.activatedRoute.snapshot);
  
  this.id = this.activatedRoute.snapshot.params['id'];
  //this.residence = this.listResidences.find(res => res.id == this.id);
  this.residenceService.findResidenceById(this.id).subscribe((data)=>{
    this.residence = data;
  });
  //console.log(this.residence);

  console.log("Residences Disponible: " + this.commonService.getSameValueOf(this.listResidences, "status", "Disponible"));
  console.log("Residences Vendu: " + this.commonService.getSameValueOf(this.listResidences, "status", "Vendu"));
  console.log("Residences En Construction: " + this.commonService.getSameValueOf(this.listResidences, "status", "En Construction"));
  console.log("Residences à Rades: " + this.commonService.getSameValueOf(this.listResidences, "address", "Rades"));


}

goToList(){
  //this.router.navigate(['/residence']);
  this.router.navigateByUrl('/residence');
}

}
