import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-testmonial-card',
  imports: [],
  templateUrl: './testmonial-card.html',
  styleUrl: './testmonial-card.scss',
})
export class TestmonialCard {
  @Input() name!:string ;
  @Input() title!:string ;
  @Input() rate!:number ;
  @Input() image!:string ;

  
}
