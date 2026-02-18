/*
* File: about.component.ts
* Author: Buglyos Attila
* Copyright: 2026, Buglyos Attila
* Group: Szoft II/e
* Date: 2026.02.18
* Github: https://github.com/Buglyos/
* Licenc: MIT
*/



import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],   
  template: `
    <div style="
      max-width: 350px;
      padding: 20px;
      border-radius: 12px;
      background: #f7f7f7;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    ">
      <h2 style="margin-top:0;">Névjegy</h2>

      <p><strong>Név:</strong> {{ name }}</p>
      <p><strong>Osztály:</strong> {{ className }}</p>
      <p><strong>Dátum:</strong> {{ today | date:'yyyy.MM.dd' }}</p>
    </div>
  `
})
export class AboutComponent {
  name = 'Buglyos Attila';
  className = 'II/E';
  today = new Date();
}
