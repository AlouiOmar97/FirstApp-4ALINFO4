import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Residence } from '../core/models/residence';

@Injectable({
  providedIn: 'root'
})
export class ResidenceService {
  private apiUrl = 'http://localhost:3000/residence/';
  constructor(private http: HttpClient) { }

  findAllResidences(): Observable<Residence[]>{
    return this.http.get<Residence[]>(this.apiUrl);
  }

  findResidenceById(id: string): Observable<Residence>{
    return this.http.get<Residence>(this.apiUrl+id);
  }

  addResidence(residence: Residence): Observable<Residence>{
    return this.http.post<Residence>(this.apiUrl, residence);
  }

  updateResidence(id: string, residence: Residence): Observable<Residence>{
    return this.http.put<Residence>(this.apiUrl+id, residence);
  }

  deleteResidence(id: string): Observable<void>{
    return this.http.delete<void>(this.apiUrl+id);
  }

}
