import { Component } from '@angular/core';
import { RulesIcon } from '../icons/rules-icon/rules-icon';
import { CloseIcon } from '../icons/close-icon/close-icon';

@Component({
  selector: 'app-rules',
  imports: [RulesIcon, CloseIcon],
  templateUrl: './rules.html',
  styleUrl: './rules.css',
})
export class Rules {
  isOpen = false;

  open() {
    this.isOpen = true;
  }

  close() {
    this.isOpen = false;
  }
}
