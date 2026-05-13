import { Component, signal } from '@angular/core';
import { Rules } from './shared/components/rules/rules';
import { Header } from './shared/header/header';
import { gameService } from './core/services/gameService.service';
import { Home } from './feature/home/home';
import { Outcome } from './feature/outcome/outcome';

@Component({
  selector: 'app-root',
  imports: [Rules, Header, Home, Outcome],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor(public gameService: gameService) {}

  protected readonly title = signal('rock-paper-scissors-angular');
}
