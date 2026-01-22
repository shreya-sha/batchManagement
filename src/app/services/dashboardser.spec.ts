import { TestBed } from '@angular/core/testing';

import { Dashboardser } from './dashboardser';

describe('Dashboardser', () => {
  let service: Dashboardser;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Dashboardser);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
