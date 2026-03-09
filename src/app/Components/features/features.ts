import { Component } from '@angular/core';
import { FeatureCard } from "./feature-card/feature-card";
import { MainTitle } from "../main-title/main-title";


@Component({
  selector: 'app-features',
  imports: [FeatureCard, MainTitle],
  templateUrl: './features.html',
  styleUrl: './features.scss',
})
export class Features {
  images:string[] = ['imgs/features-01.jpg','imgs/features-02.jpg','imgs/features-03.jpg'];
}
