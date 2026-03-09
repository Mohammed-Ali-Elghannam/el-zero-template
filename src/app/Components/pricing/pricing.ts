import { Component } from '@angular/core';
import { MainTitle } from "../main-title/main-title";
import { PricingCard } from "./pricing-card/pricing-card";

@Component({
  selector: 'app-pricing',
  imports: [MainTitle, PricingCard],
  templateUrl: './pricing.html',
  styleUrl: './pricing.scss',
})
export class Pricing {

  data = [
    {
     type: 'Basic',
     price: '15 $',
     duration: 'Per Month',
     image: 'imgs/hosting-basic.png',
     benefits:[
      '10GB HDD Space','5 Email Addresses','2 Subdomains','4 Databases','Basic support'
     ]    
    },

    {
     type: 'Advanced',
     price: '25 $',
     duration: 'Per Month',
     image: 'imgs/hosting-advanced.png',
     benefits:[
      '20GB HDD Space','10 Email Addresses','5 Subdomains','8 Databases','Advanced support'
     ]    
    },

    {
     type: 'Professional',
     price: '50 $',
     duration: 'Per Month',
     image: 'imgs/hosting-professional.png',
     benefits:[
      '40GB HDD Space','20 Email Addresses','8 Subdomains','15 Databases','Professional support'
     ]    
    },
  ]

}
