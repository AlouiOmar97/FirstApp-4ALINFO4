import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Plant } from '../core/models/plant';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlantService {
  private apiUrl = 'http://localhost:3000/plant/';

  constructor(private http: HttpClient) { }

  findAllPlants(): Observable<Plant[]> {
    return this.http.get<Plant[]>(this.apiUrl);
  }

  findPlantById(id: string): Observable<Plant> {
    return this.http.get<Plant>(this.apiUrl + id);
  }

  deletePlant(id: string): Observable<void> {
    return this.http.delete<void>(this.apiUrl + id);
  }

  addPlant(plant: Plant): Observable<Plant> {
    return this.http.post<Plant>(this.apiUrl, plant);
  }

  updatePlant(id: string, plant: Plant): Observable<Plant> {
    return this.http.put<Plant>(this.apiUrl + id, plant);
  }

}
