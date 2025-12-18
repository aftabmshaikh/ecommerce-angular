import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  templateUrl: './loading-spinner.component.html',
  styleUrls: ['./loading-spinner.component.scss']
})
export class LoadingSpinnerComponent {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() message = 'Loading...';
  @Input() fullScreen = false;
  @Input() backdrop = true;
  @Input() type: 'border' | 'grow' = 'border';
  @Input() color: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' = 'primary';

  get spinnerClass(): string {
    const sizeClass = {
      'sm': 'spinner-border-sm',
      'md': '',
      'lg': 'spinner-border-lg'
    }[this.size];

    return `text-${this.color} ${this.type === 'border' ? 'spinner-border' : 'spinner-grow'} ${sizeClass}`;
  }

  get containerClass(): string {
    return this.fullScreen 
      ? 'position-fixed top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center z-1050 bg-light bg-opacity-75' 
      : 'd-flex flex-column justify-content-center align-items-center';
  }
}
