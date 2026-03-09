import { Component } from '@angular/core';
import { MainTitle } from "../main-title/main-title";
import { ArticleCard } from "./article-card/article-card";

@Component({
  selector: 'app-articles',
  imports: [MainTitle, ArticleCard],
  templateUrl: './articles.html',
  styleUrl: './articles.scss',
})
export class Articles {
  images:string[] = ['imgs/cat-01.jpg','imgs/cat-02.jpg','imgs/cat-03.jpg','imgs/cat-04.jpg','imgs/cat-05.jpg','imgs/cat-06.jpg','imgs/cat-07.jpg','imgs/cat-08.jpg'];
}
