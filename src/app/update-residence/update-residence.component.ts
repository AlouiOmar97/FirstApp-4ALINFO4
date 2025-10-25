import { Component } from '@angular/core';
import { LogService } from '../services/log.service';
import { ResidenceService } from '../services/residence.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Residence } from '../core/models/residence';

@Component({
  selector: 'app-update-residence',
  templateUrl: './update-residence.component.html',
  styleUrls: ['./update-residence.component.css']
})
export class UpdateResidenceComponent {
  residence: Residence={ id: '', name: '', address: '', image: '../../assets/images/R2.jpg', status: 'Disponible', location: false };
  updateResidenceForm!: FormGroup;
  text="hello"
  id!:string;
  constructor(private logService: LogService, private residenceService: ResidenceService, private router: Router, private activatedRoute: ActivatedRoute){}
  ngOnInit(): void {
    this.id = this.activatedRoute.snapshot.params['id'];
    this.residenceService.findResidenceById(this.id).subscribe((data)=>{
      this.residence = data;
      this.updateResidenceForm = new FormGroup({
      name: new FormControl(this.residence.name , [Validators.required, Validators.minLength(3)]),
      address: new FormControl(this.residence.address, Validators.required),
      image: new FormControl(this.residence.image),
      status: new FormControl(this.residence.status),
      location: new FormControl(this.residence.location)
    });
    });
    
  }

  get name() { return this.updateResidenceForm.get('name'); }
  get address() { return this.updateResidenceForm.get('address'); }
  get status() { return this.updateResidenceForm.get('status'); }
  get image() { return this.updateResidenceForm.get('image'); }
  updateResidence(){
    console.log(this.updateResidenceForm.value);
    this.logService.warn(this.updateResidenceForm.value)
    this.residenceService.updateResidence(this.id, this.updateResidenceForm.value).subscribe((data) => {
      console.log("Residence updated successfully:", data);
      this.router.navigateByUrl('/residence');
    });
  }
}
