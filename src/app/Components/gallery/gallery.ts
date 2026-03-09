import { Component } from '@angular/core';
import { GalleryCard } from "./gallery-card/gallery-card";
import { MainTitle } from "../main-title/main-title";

@Component({
  selector: 'app-gallery',
  imports: [GalleryCard, MainTitle],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {

  images:string[] = ['imgs/gallery-01.png','imgs/gallery-02.png','imgs/gallery-03.jpg','imgs/gallery-04.png','imgs/gallery-05.jpg','imgs/gallery-06.png'];

}
