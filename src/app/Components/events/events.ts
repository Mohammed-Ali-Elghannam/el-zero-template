import { Component } from '@angular/core';
import { MainTitle } from "../main-title/main-title";

@Component({
  selector: 'app-events',
  imports: [MainTitle],
  templateUrl: './events.html',
  styleUrl: './events.scss',
})
export class Events {

  units =[
    {
      duration: '15',
      unit: 'Days'
    },

    {
      duration: '08',
      unit: 'Hours'
    },

    {
      duration: '30',
      unit: 'Minutes'
    },

    {
      duration: '10',
      unit: 'Seconds'
    }
  ]
}
