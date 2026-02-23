import { Component, OnInit, signal } from '@angular/core';
import { Application } from '../../shared/models/application.model';
import { ApplicationService } from '../../core/services/application.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { ApplicationItemComponent } from '../application-item/application-item.component';

@Component({
  selector: 'app-applications',
  imports: [
    ApplicationItemComponent
  ],
  templateUrl: './applications.component.html',
  styleUrl: './applications.component.css',
})

export class ApplicationsComponent implements OnInit {
  applications = signal<Application[]>([]);

  constructor(
    private applicationService: ApplicationService,
    private authService: AuthService,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    const user = this.authService.currentUser();
    if (user) {
      this.applicationService.getApplicationsByUser(Number(user.id)).subscribe({
        next: (apps) => this.applications.set(apps)
      });
    }
  }

  removeApplication(id: number) {
    this.applicationService.deleteApplication(id).subscribe({
      next: () => {
        this.applications.update(apps => apps.filter(a => a.id !== id));
        this.toastService.showSuccess('Application deleted');
      },
      error: () => this.toastService.showError('Failed to delete application')
    });
  }

  updateStatus(event: { id: number; status: string }) {
    this.applicationService.updateApplicationStatus(event.id, event.status).subscribe({
      next: (updated) => {
        this.applications.update(apps =>
          apps.map(a => a.id === event.id ? { ...a, status: event.status } : a)
        );
        this.toastService.showSuccess(`Status updated to ${event.status}`);
      },
      error: () => this.toastService.showError('Failed to update status')
    });
  }
}
