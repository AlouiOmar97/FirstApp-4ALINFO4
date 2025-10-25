import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ResidencesComponent } from './residences/residences.component';
import { AppRoutingModule } from './app-routing.module';
import { ApartmentComponent } from './apartment/apartment.component';
import { HomeComponent } from './home/home.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ResidenceDetailsComponent } from './residence-details/residence-details.component';
import { AnnonceModule } from './annonce/annonce.module';
import { AddResidenceComponent } from './add-residence/add-residence.component';
import { UpdateResidenceComponent } from './update-residence/update-residence.component';
import { UpdateApartmentComponent } from './update-apartment/update-apartment.component';
import { AddApartmentComponent } from './add-apartment/add-apartment.component';
import { HttpClientModule } from '@angular/common/http';
import { PlantsComponent } from './plants/plants.component';
import { PlantDetailsComponent } from './plant-details/plant-details.component';
import { AddPlantComponent } from './add-plant/add-plant.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    ResidencesComponent,
    ApartmentComponent,
    HomeComponent,
    NotFoundComponent,
    ResidenceDetailsComponent,
    AddResidenceComponent,
    UpdateResidenceComponent,
    UpdateApartmentComponent,
    AddApartmentComponent,
    PlantsComponent,
    PlantDetailsComponent,
    AddPlantComponent
  ],
  imports: [
    BrowserModule,
    AnnonceModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
