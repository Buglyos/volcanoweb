import { Component, OnInit } from '@angular/core';
import { ResearcherService } from '../shared/researcher.service';
import { Researcher } from '../shared/researcher.model';


@Component({
  selector: 'app-researcher',
  templateUrl: './researcher.component.html',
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
        this.researchers = response.data;
        console.log("Betöltött kutatók:", this.researchers);
      },
      error: (err) => {
        console.error("Hiba a kutatók lekérésekor:", err);
      }
    });
  }
}
