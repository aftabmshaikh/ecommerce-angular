import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$: Observable<boolean> = this.loadingSubject.asObservable();

  constructor(private spinner: NgxSpinnerService) {}

  show(showSpinner: boolean = true): void {
    this.loadingSubject.next(true);
    if (showSpinner) {
      this.spinner.show();
    }
  }

  hide(): void {
    this.loadingSubject.next(false);
    this.spinner.hide();
  }

  isLoading(): boolean {
    return this.loadingSubject.value;
  }
}
