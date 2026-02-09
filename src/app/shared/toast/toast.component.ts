import { Component, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ToastMessage, ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  template: `
    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index:1200">
      @for (toast of toasts; track toast) {
        <div
          class="toast show align-items-center text-bg-{{ toast.type }} mb-2 border-0 shadow fade-toast"
        >
          <div class="d-flex">
            <div class="toast-body">
              {{ toast.message }}
            </div>

            <button
              type="button"
              class="btn-close btn-close-white me-2 m-auto"
              aria-label="Close"
              (click)="removeToast(toast)"
            ></button>
          </div>

          <div class="toast-progress"></div>
        </div>
      }
    </div>
  `,
  styles: [`
    .fade-toast {
      animation: fadeIn .25s ease-out, fadeOut .3s ease-in 3.7s forwards;
    }

    .toast-progress {
      height: 3px;
      background: rgba(255,255,255,.8);
      animation: progress 4s linear forwards;
    }

    @keyframes progress {
      from { width: 100%; }
      to { width: 0%; }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeOut {
      to { opacity: 0; transform: translateY(-8px); }
    }
  `]
})
export class ToastContainerComponent implements OnDestroy {
  toasts: ToastMessage[] = [];
  private sub!: Subscription;

  constructor(private toastService: ToastService) {
    this.sub = this.toastService.toast$.subscribe(toast => {
      this.toasts.push(toast);

      setTimeout(() => {
        this.removeToast(toast);
      }, 4000);
    });
  }

  removeToast(toast: ToastMessage) {
    this.toasts = this.toasts.filter(t => t !== toast);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
