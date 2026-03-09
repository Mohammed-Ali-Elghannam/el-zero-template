import { Component } from '@angular/core';
import { MainTitle } from "../main-title/main-title";
import { ServiceCard } from "./service-card/service-card";
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-services',
  imports: [MainTitle, ServiceCard],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {

  data = [
    {
      title: 'Security',
      icon: 'ri-shield-user-fill',
      count:'01'
    },

    {
      title: 'Fixing Issues',
      icon: 'ri-tools-fill',
      count:'02'
    },

    {
      title: 'Location',
      icon: 'ri-road-map-fill',
      count:'03'
    },

    {
      title: 'Coding',
      icon: 'ri-mac-line',
      count:'04'
    },

      {
      title: 'Marketing',
      icon: 'ri-megaphone-fill',
      count:'05'
    },

    {
      title: 'Design',
      icon: 'ri-palette-fill',
      count:'06'
    },
  ]
}
