import { TestBed } from '@angular/core/testing';

import { Httpser } from './httpser';

describe('Httpser', () => {
  let service: Httpser;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Httpser);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
