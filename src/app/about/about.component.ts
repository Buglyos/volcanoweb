import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {

  name: string = 'Buglyos Attila';
  className: string = 'XY osztály'; // ide írd a ténylegeset
  today: Date = new Date();
}
