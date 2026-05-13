import { Injectable } from '@angular/core';
import { BtnType } from '../../shared/models/btn-types';

@Injectable({
  providedIn: 'root',
})
export class gameService {
  choices: BtnType[] = ['rock', 'paper', 'scissors', 'lizard', 'spock'];
  outcomes = {
    'rock-scissors': 'win',
    'rock-paper': 'lose',
    'rock-rock': 'draw',
    'rock-lizard': 'win',
    'rock-spock': 'lose',

    'scissors-scissors': 'draw',
    'scissors-paper': 'win',
    'scissors-rock': 'lose',
    'scissors-lizard': 'win',
    'scissors-spock': 'lose',

    'paper-scissors': 'lose',
    'paper-paper': 'draw',
    'paper-rock': 'win',
    'paper-spock': 'win',
    'paper-lizard': 'lose',

    'lizard-scissors': 'lose',
    'lizard-paper': 'win',
    'lizard-rock': 'lose',
    'lizard-spock': 'win',
    'lizard-lizard': 'draw',

    'spock-scissors': 'win',
    'spock-paper': 'lose',
    'spock-rock': 'win',
    'spock-spock': 'draw',
    'spock-lizard': 'lose',
  };

  state = {
    playerChoice: '' as BtnType,
    pcChoice: '' as BtnType,
    outCome: '',
    score: 0,
  };

  gameLogic(params: BtnType) {
    this.state.pcChoice = this.choices[Math.floor(Math.random() * this.choices.length)];
    this.state.playerChoice = params;
    this.state.outCome = this.outcomes[
      (this.state.pcChoice + '-' + this.state.playerChoice) as keyof typeof this.outcomes
    ] as string;
    this.updateScore();
  }

  updateScore() {
    if (this.state.outCome === 'win') {
      this.state.score += 1;
    }
  }

  gameReset() {
    this.state.playerChoice = '' as BtnType;
    this.state.pcChoice = '' as BtnType;
    this.state.outCome = '';
  }
}
