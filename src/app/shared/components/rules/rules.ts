import { Component } from '@angular/core';
import { CloseIcon } from '../../icons/ui/close-icon/close-icon';

@Component({
  selector: 'app-rules',
  imports: [CloseIcon],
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
