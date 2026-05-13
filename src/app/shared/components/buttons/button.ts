import { Component } from '@angular/core';
import { BtnModal } from '../../models/btn-model';
import { RockIcon } from '../../icons/game/rock-icon/rock-icon';
import { LizardIcon } from '../../icons/game/lizard-icon/lizard-icon';
import { PaperIcon } from '../../icons/game/paper-icon/paper-icon';
import { ScissorsIcon } from '../../icons/game/scissors-icon/scissors-icon';
import { SpockIcon } from '../../icons/game/spock-icon/spock-icon';
import { NgClass, NgComponentOutlet } from '@angular/common';
import { BtnType } from '../../models/btn-types';
import { gameService } from '../../../core/services/gameService.service';
import { ButtonService } from '../../../core/services/buttons.service';

@Component({
  selector: 'app-button',
  imports: [NgComponentOutlet, NgClass],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  constructor(
    private gameService: gameService,
    public buttonService: ButtonService,
  ) {}

  onPlayerChoice(choice: BtnType) {
    this.gameService.gameLogic(choice);
  }
}
