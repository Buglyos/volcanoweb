/*
* File: researcher.service.spec.ts
* Author: Buglyos Attila
* Copyright: 2026, Buglyos Attila
* Group: Szoft II/e
* Date: 2026.02.18
* Github: https://github.com/Buglyos/
* Licenc: MIT
*/


import { TestBed } from '@angular/core/testing';

import { ResearcherService } from './researcher.service';

describe('ResearcherService', () => {
  let service: ResearcherService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ResearcherService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
