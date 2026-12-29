import { Component, EventEmitter, inject, Output } from '@angular/core';
import { ThemeToggle } from '../../ui/theme-toggle/theme-toggle';
import { ThemeService } from '../../../core/services/theme.service';

export type HeaderRoute = 'catalogue' | 'compare' | '404';

@Component({
  imports: [ThemeToggle],
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  readonly themeService = inject(ThemeService);

  @Output() routeSelected = new EventEmitter<HeaderRoute>();

  selectRoute(route: HeaderRoute): void {
    this.routeSelected.emit(route);
  }
}
