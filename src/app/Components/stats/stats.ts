import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-stats',
  imports: [CommonModule],
  templateUrl: './stats.html',
  styleUrl: './stats.scss',
})
export class Stats {

  data = [
    {
      count: '300',
      text:'Clients',
      icon:'ri-user-line'
    },

    {
      count: '400',
      text:'Projects',
      icon:'ri-code-s-slash-line'
    },   
    {
      count: '12',
      text:'Countries',
      icon:'ri-global-line'
    },    
    {
      count: '500K',
      text:'Money',
      icon:'ri-money-dollar-box-line'
    },
  ]
}
