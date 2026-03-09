import { Component } from '@angular/core';
import { TestmonialCard } from "./testmonial-card/testmonial-card";
import { MainTitle } from "../main-title/main-title";

@Component({
  selector: 'app-testmonials',
  imports: [TestmonialCard, MainTitle],
  templateUrl: './testmonials.html',
  styleUrl: './testmonials.scss',
})
export class Testmonials {

  data = [
    {
      name: 'El-ghannam',
      title: 'Frontend Developer',
      image: 'imgs/avatar-04.png',
      rate: 4
    },

    {
      name: 'Syed Sameh',
      title: 'Python Developer',
      image: 'imgs/avatar-05.png',
      rate: 4
    },

    {
      name: 'Yassen Ahmed',
      title: 'Java Developer',
      image: 'imgs/avatar-06.png',
      rate: 4
    },

    {
      name: 'Saed Saad',
      title: 'Web Developer',
      image: 'imgs/avatar-03.png',
      rate: 5
    },

    {
      name: 'Yousef Saef',
      title: 'Backend Developer',
      image: 'imgs/avatar-01.png',
      rate: 5
    },

    {
      name: 'Fathy Samir',
      title: 'Frontend Developer',
      image: 'imgs/avatar-02.png',
      rate: 4
    },

  ]
}
