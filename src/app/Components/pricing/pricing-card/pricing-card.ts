import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-pricing-card',
  imports: [CommonModule],
  templateUrl: './pricing-card.html',
  styleUrl: './pricing-card.scss',
})
export class PricingCard {
  @Input() type!:string;
  @Input() price!:string;
  @Input() duration!:string;
  @Input() image!:string;
  @Input() benefits!:string[];
}

