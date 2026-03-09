import { Component } from '@angular/core';
import { MainTitle } from "../main-title/main-title";
import { SkillItem } from "./skill-item/skill-item";

@Component({
  selector: 'app-skills',
  imports: [MainTitle, SkillItem],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  skills = [
    {
      name:'HTML',
      progress:'80%'
    },

    {
      name:'CSS',
      progress:'90%'
    },

    {
      name:'JavaScript',
      progress:'80%'
    },

    {
      name:'TypeScript',
      progress:'85%'
    },

    {
      name:'Bootstrap',
      progress:'80%'
    },

    {
      name:'TailwindCSS',
      progress:'80%'
    },

    {
      name:'Angular',
      progress:'90%'
    }


  ]
}
