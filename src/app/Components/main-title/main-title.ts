import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-main-title',
  imports: [],
  templateUrl: './main-title.html',
  styleUrl: './main-title.scss',
})
export class MainTitle {
  @Input() title!:string;

}
