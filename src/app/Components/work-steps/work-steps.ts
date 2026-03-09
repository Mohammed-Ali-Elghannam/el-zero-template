import { Component } from '@angular/core';
import { WorkStepCard } from "./work-step-card/work-step-card";
import { MainTitle } from "../main-title/main-title";

@Component({
  selector: 'app-work-steps',
  imports: [WorkStepCard, MainTitle],
  templateUrl: './work-steps.html',
  styleUrl: './work-steps.scss',
})
export class WorkSteps {
  data = [
    {
      title:'Bussiness Analysis',
      image:'imgs/work-steps-1.png'
    },

    {
      title:'Architecture',
      image:'imgs/work-steps-2.png'
    },

    {
      title:'Development',
      image:'imgs/work-steps-3.png'
    },
  ]
}
