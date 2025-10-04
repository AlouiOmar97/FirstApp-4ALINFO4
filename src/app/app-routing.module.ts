import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ResidencesComponent } from './residences/residences.component';
import { ApartmentComponent } from './apartment/apartment.component';
import { HomeComponent } from './home/home.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ResidenceDetailsComponent } from './residence-details/residence-details.component';
import { AddResidenceComponent } from './add-residence/add-residence.component';
import { UpdateResidenceComponent } from './update-residence/update-residence.component';
import { AddApartmentComponent } from './add-apartment/add-apartment.component';
import { UpdateApartmentComponent } from './update-apartment/update-apartment.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'apartment', component: ApartmentComponent },
  { path: 'apartment/add', component: AddApartmentComponent },
  { path: 'apartment/update/:id', component: UpdateApartmentComponent },
  { path: 'residence', component: ResidencesComponent },
  { path: 'residence/add', component: AddResidenceComponent },
  { path: 'residence/details/:id', component: ResidenceDetailsComponent },
  { path: 'residence/update/:id', component: UpdateResidenceComponent },
  { path: 'apartment', component: ApartmentComponent },
  { path: '**', component: NotFoundComponent },
];

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forRoot(routes),
    CommonModule
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
