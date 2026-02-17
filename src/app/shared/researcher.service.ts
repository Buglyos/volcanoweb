import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Researcher } from './researcher.model';

@Injectable({
  providedIn: 'root'
})
export class ResearcherService {

  private apiUrl = 'http://localhost:8000/api/researchers';

  constructor(private http: HttpClient) {}

  getResearchers(): Observable<{ success: boolean; data: Researcher[] }> {
    return this.http.get<{ success: boolean; data: Researcher[] }>(this.apiUrl);
  }
}
