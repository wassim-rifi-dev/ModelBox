import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { Header, HeaderRoute } from './shared/components/header/header';
import { Footer } from './shared/components/footer/footer';

@Component({
  imports: [RouterOutlet, Header, Footer],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ModelBox');

  themeService = inject(ThemeService)
  private router = inject(Router);

  onRouteSelected(route: HeaderRoute): void {
    this.router.navigate([route]);
  }
}
