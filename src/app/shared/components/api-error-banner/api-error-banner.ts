import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-api-error-banner',
  styleUrl: './api-error-banner.css',
  templateUrl: './api-error-banner.html',
})
export class ApiErrorBanner {
  status = input.required<number>();
  url = input.required<string>();
  restore = output<void>();
}
