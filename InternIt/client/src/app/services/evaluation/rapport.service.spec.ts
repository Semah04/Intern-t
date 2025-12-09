/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { RapportService } from './rapport.service';

describe('Service: Rapport', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RapportService]
    });
  });

  it('should ...', inject([RapportService], (service: RapportService) => {
    expect(service).toBeTruthy();
  }));
});
