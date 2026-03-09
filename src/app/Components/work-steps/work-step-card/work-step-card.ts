import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-work-step-card',
  imports: [],
  templateUrl: './work-step-card.html',
  styleUrl: './work-step-card.scss',
})
export class WorkStepCard {
  @Input() title!:string;
  @Input() imgae!:string;
}
