import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Rules } from './shared/rules/rules';
import { Header } from './shared/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Rules, Header],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('rock-paper-scissors-angular');
}
