import { BtnModal } from '../../shared/models/btn-model';
import { RockIcon } from '../../shared/icons/game/rock-icon/rock-icon';
import { LizardIcon } from '../../shared/icons/game/lizard-icon/lizard-icon';
import { PaperIcon } from '../../shared/icons/game/paper-icon/paper-icon';
import { ScissorsIcon } from '../../shared/icons/game/scissors-icon/scissors-icon';
import { SpockIcon } from '../../shared/icons/game/spock-icon/spock-icon';
import { BtnType } from '../../shared/models/btn-types';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ButtonService {
  BTN_ICON_MAP: Record<BtnType, any> = {
    lizard: LizardIcon,
    paper: PaperIcon,
    rock: RockIcon,
    scissors: ScissorsIcon,
    spock: SpockIcon,
  };

  readonly iconMap = this.BTN_ICON_MAP;

  buttons: BtnModal[]  = [
    { name: 'Scissors', type: 'scissors' },
    { name: 'Spock', type: 'spock' },
    { name: 'Paper', type: 'paper' },
    { name: 'Lizard', type: 'lizard' },
    { name: 'Rock', type: 'rock' },
  ];

  btnStyles = {
    scissors: 'bg-gold-500',
    spock: 'bg-light-blue-400',
    paper: 'bg-blue-500',
    lizard: 'bg-purple-600',
    rock: 'bg-red-600',
  };

  wrapStyles = {
    scissors: 'col-span-2',
    spock: '-translate-x-15 -translate-y-10',
    paper: 'translate-x-15 -translate-y-10',
    lizard: '-translate-x-5',
    rock: 'translate-x-5',
  };

  btnShadows = {
    rock: 'shadow-[0px_5px_0px_2px_var(--color-red-800)]',
    paper: 'shadow-[0px_5px_0px_2px_var(--color-blue-700)]',
    scissors: 'shadow-[0px_5px_0px_2px_var(--color-gold-600)]',
    spock: 'shadow-[0px_5px_0px_2px_var(--color-light-blue-500)]',
    lizard: 'shadow-[0px_5px_0px_2px_var(--color-purple-700)]',
  };
}
