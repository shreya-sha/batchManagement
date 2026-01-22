import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CandidateRecordings } from './candidate-recordings';

describe('CandidateRecordings', () => {
  let component: CandidateRecordings;
  let fixture: ComponentFixture<CandidateRecordings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CandidateRecordings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CandidateRecordings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
