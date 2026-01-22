import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Batchsession } from './batchsession';

describe('Batchsession', () => {
  let component: Batchsession;
  let fixture: ComponentFixture<Batchsession>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Batchsession]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Batchsession);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
