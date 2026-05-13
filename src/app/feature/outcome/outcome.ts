import { Component } from '@angular/core';
import { gameService } from '../../core/services/gameService.service';
import { ButtonService } from '../../core/services/buttons.service';
import { NgClass, NgComponentOutlet } from '@angular/common';


@Component({
  selector: 'app-outcome',
  imports: [NgClass , NgComponentOutlet],
  templateUrl: './outcome.html',
  styleUrl: './outcome.css',
})
export class Outcome {
  constructor(
    public gameService: gameService,
    public buttonService: ButtonService,
  ) {}

  gameReset() {
    this.gameService.gameReset();
  }
}
