import { Injectable, Service, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {
    theme = signal<Theme>(
        (localStorage.getItem("theme") as Theme) || 'light'
    );

    constructor() {
        this.applyTheme(this.theme());
    }

    private applyTheme(theme: Theme): void {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem("theme", theme);
    }

    toggleTheme(): void {
        const newTheme = this.theme() == 'light' ? 'dark' : 'light';

        this.theme.set(newTheme);
        this.applyTheme(newTheme);
    }

    isDark(): boolean {
        return this.theme() === 'dark';
    }
}
