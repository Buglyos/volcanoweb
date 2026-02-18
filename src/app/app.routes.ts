/*
* File: app.routes.ts
* Author: Buglyos Attila
* Copyright: 2026, Buglyos Attila
* Group: Szoft II/e
* Date: 2026.02.18
* Github: https://github.com/Buglyos/
* Licenc: MIT
*/

import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ResearcherComponent } from './researcher/researcher.component';
import { AboutComponent } from './about/about.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'researchers', component: ResearcherComponent },
  { path: 'about', component: AboutComponent }
];
