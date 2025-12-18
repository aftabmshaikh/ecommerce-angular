import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  constructor(private toastr: ToastrService) {}

  /**
   * Show a success notification
   * @param message The message to display
   * @param title Optional title
   */
  showSuccess(message: string, title: string = 'Success'): void {
    this.toastr.success(message, title, {
      timeOut: 3000,
      progressBar: true,
      closeButton: true,
      positionClass: 'toast-bottom-right',
    });
  }

  /**
   * Show an error notification
   * @param message The message to display
   * @param title Optional title
   */
  showError(message: string, title: string = 'Error'): void {
    this.toastr.error(message, title, {
      timeOut: 5000,
      progressBar: true,
      closeButton: true,
      positionClass: 'toast-bottom-right',
      enableHtml: true
    });
  }

  /**
   * Show an info notification
   * @param message The message to display
   * @param title Optional title
   */
  showInfo(message: string, title: string = 'Info'): void {
    this.toastr.info(message, title, {
      timeOut: 3000,
      progressBar: true,
      closeButton: true,
      positionClass: 'toast-bottom-right'
    });
  }

  /**
   * Show a warning notification
   * @param message The message to display
   * @param title Optional title
   */
  showWarning(message: string, title: string = 'Warning'): void {
    this.toastr.warning(message, title, {
      timeOut: 4000,
      progressBar: true,
      closeButton: true,
      positionClass: 'toast-bottom-right'
    });
  }

  /**
   * Show a notification with custom options
   * @param type The type of notification
   * @param message The message to display
   * @param title Optional title
   * @param options Custom options for the notification
   */
  show(
    type: NotificationType,
    message: string,
    title: string = '',
    options: any = {}
  ): void {
    const defaultOptions = {
      timeOut: type === 'error' ? 5000 : 3000,
      progressBar: true,
      closeButton: true,
      positionClass: 'toast-bottom-right',
      ...options
    };

    switch (type) {
      case 'success':
        this.toastr.success(message, title, defaultOptions);
        break;
      case 'error':
        this.toastr.error(message, title, defaultOptions);
        break;
      case 'info':
        this.toastr.info(message, title, defaultOptions);
        break;
      case 'warning':
        this.toastr.warning(message, title, defaultOptions);
        break;
      default:
        this.toastr.show(message, title, defaultOptions);
    }
  }

  /**
   * Clear all notifications
   */
  clearAll(): void {
    this.toastr.clear();
  }

  /**
   * Remove a specific notification
   * @param toastId The ID of the toast to remove
   */
  remove(toastId: number): void {
    this.toastr.remove(toastId);
  }
}
