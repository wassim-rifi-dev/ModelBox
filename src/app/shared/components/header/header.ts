import { Component, inject, output } from '@angular/core';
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

  routeSelected = output<HeaderRoute>();

  selectRoute(route: HeaderRoute): void {
    this.routeSelected.emit(route);
  }
}
