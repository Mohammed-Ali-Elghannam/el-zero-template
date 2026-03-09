import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkSteps } from './work-steps';

describe('WorkSteps', () => {
  let component: WorkSteps;
  let fixture: ComponentFixture<WorkSteps>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkSteps]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkSteps);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
