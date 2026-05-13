import { Component } from '@angular/core';
import { Logo } from '../icons/ui/logo/logo';
import { gameService } from '../../core/services/gameService.service';

@Component({
  selector: 'app-header',
  imports: [Logo],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(public gameService: gameService) {}
}
