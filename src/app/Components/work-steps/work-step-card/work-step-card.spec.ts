import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkStepCard } from './work-step-card';

describe('WorkStepCard', () => {
  let component: WorkStepCard;
  let fixture: ComponentFixture<WorkStepCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkStepCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkStepCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
