import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Researcher {
  id?: number;
  name: string;
  field: string;
  institution: string;
}

@Injectable({
  providedIn: 'root'
})
export class ResearcherService {

  private baseUrl = 'http://localhost:8080/researchers'; // igazítsd a backendhez

  constructor(private http: HttpClient) { }

  getAll(): Observable<Researcher[]> {
    return this.http.get<Researcher[]>(this.baseUrl);
  }

  create(researcher: Researcher): Observable<Researcher> {
    return this.http.post<Researcher>(this.baseUrl, researcher);
  }
}
