/*
* File: researcher.component.ts
* Author: Buglyos Attila
* Copyright: 2026, Buglyos Attila
* Group: Szoft II/e
* Date: 2026.02.18
* Github: https://github.com/Buglyos/
* Licenc: MIT
*/


import { Component, OnInit } from '@angular/core';
import { ResearcherService } from '../shared/researcher.service';
import { Researcher } from '../shared/researcher.model';

@Component({
  selector: 'app-researcher',
  templateUrl: './researcher.component.html',
  styleUrls: ['./researcher.component.css']
})
export class ResearcherComponent implements OnInit {

  researchers: Researcher[] = [];

  constructor(private researcherService: ResearcherService) {}

  ngOnInit(): void {
    this.loadResearchers();
  }

  loadResearchers() {
    this.researcherService.getResearchers().subscribe({
      next: (response) => {
        console.log("Kutatók lekérés");
        this.researchers = response.data;
        console.log("Betöltött kutatók:", this.researchers);
      },
      error: (err) => {
        console.error("Hiba a kutatók lekérésekor:", err);
      }
    });
  }
}
