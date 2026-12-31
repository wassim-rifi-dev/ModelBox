import { Component, computed, inject, output } from '@angular/core';
import { ThemeToggle } from '../../ui/theme-toggle/theme-toggle';
import { ThemeService } from '../../../core/services/theme.service';
import { DataService } from '../../data/data.service';
import { RouterLink } from '@angular/router';

export type HeaderRoute = 'catalogue' | 'compare' | '404';

@Component({
  imports: [ThemeToggle, RouterLink],
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  readonly themeService = inject(ThemeService);
  private dataService = inject(DataService);

  apiError = this.dataService.apiError;

  routeSelected = output<HeaderRoute>();

  selectRoute(route: HeaderRoute): void {
    this.routeSelected.emit(route);
  }

  toggleApiError(): void {
    this.apiError.update(value => !value);
  }

  selectedModelNum = computed(
    () => this.dataService.selectedModal().length
  );
}
