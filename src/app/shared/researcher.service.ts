/*
* File: researcher.service.ts
* Author: Buglyos Attila
* Copyright: 2026, Buglyos Attila
* Group: Szoft II/e
* Date: 2026.02.18
* Github: https://github.com/Buglyos/
* Licenc: MIT
*/


import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ResearcherService {

  private apiUrl = 'http://localhost:8000/api/researchers';

  constructor(private http: HttpClient) {}

  getResearchers(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}
