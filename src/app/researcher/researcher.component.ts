import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ResearcherService, Researcher } from '../researcher.service';

@Component({
  selector: 'app-researcher',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './researcher.component.html'
})
export class ResearcherComponent implements OnInit {

  researchers: Researcher[] = [];

  newResearcher: Omit<Researcher, 'id'> = {
    nev: '',
    tagsag: '',
    tapasztalat: 0,
    szakterulet: ''
  };

  constructor(private researcherService: ResearcherService) {}

  ngOnInit(): void {
    this.loadResearchers();
  }

  loadResearchers(): void {
    this.researcherService.getAllResearchers().subscribe({
      next: (data) => {
        this.researchers = data;
      },
      error: (err) => {
        console.error('Hiba a kutatók betöltésekor:', err);
      }
    });
  }

  addResearcher(): void {
    if (!this.newResearcher.nev?.trim()) {
      return;
    }

    this.researcherService.createResearcher(this.newResearcher).subscribe({
      next: (created) => {
        this.researchers = [...this.researchers, created];
        this.newResearcher = { nev: '', tagsag: '', tapasztalat: 0, szakterulet: '' };
      },
      error: (err) => {
        console.error('Hiba létrehozáskor:', err);
      }
    });
  }
}