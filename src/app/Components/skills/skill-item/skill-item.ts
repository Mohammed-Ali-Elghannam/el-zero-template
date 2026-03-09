import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skill-item',
  imports: [CommonModule],
  templateUrl: './skill-item.html',
  styleUrl: './skill-item.scss',
})
export class SkillItem {

  @Input() name!:string;
  @Input() progress!:string;


}
