import { Component } from '@angular/core';
import { MainTitle } from "../main-title/main-title";
import { TeamCard } from "./team-card/team-card";

@Component({
  selector: 'app-team',
  imports: [MainTitle, TeamCard],
  templateUrl: './team.html',
  styleUrl: './team.scss',
})
export class Team {

  images = ['imgs/team-01.jpg','imgs/team-02.jpg','imgs/team-03.jpg','imgs/team-04.jpg','imgs/team-05.png','imgs/team-06.png','imgs/team-07.jpg','imgs/team-08.jpg']
}
