import { Component, Input, OnInit } from '@angular/core';
import { Job } from '../../shared/models/job.model';
import { ApplicationService } from '../../core/services/application.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, map } from 'rxjs';
import { selectAllFavorites } from '../../store/favorites';
import { Favorite } from '../../shared/models/favorite.model';
import {addFavorite, removeFavorite} from '../../store/favorites';

@Component({
  selector: 'app-job-item',
  imports: [],
  templateUrl: './job-item.component.html',
  styleUrl: './job-item.component.css',
})
export class JobItemComponent implements OnInit {
  @Input() job!: Job;

  isFavorite$!: Observable<boolean>;
  private favoriteId$!: Observable<string | undefined>;

  constructor(
    private applicationService: ApplicationService,
    private authService: AuthService,
    private toastService: ToastService,
    private router: Router,
    private store: Store
  ) {}

  ngOnInit() {
    // Check if this job is in favorites
    this.isFavorite$ = this.store.select(selectAllFavorites).pipe(
      map(favorites => favorites.some(f => f.offerId === this.job.id))
    );

    this.favoriteId$ = this.store.select(selectAllFavorites).pipe(
      map(favorites => favorites.find(f => f.offerId === this.job.id)?.id)
    );
  }

  toggleFavorite() {
    const user = this.authService.currentUser();
    if (!user) {
      this.toastService.showWarning('Please login to save favorites');
      this.router.navigate(['/login']);
      return;
    }


    this.favoriteId$.subscribe(favoriteId => {

      if (favoriteId) {
        this.store.dispatch(removeFavorite({ favoriteId: favoriteId }));
      } else {
        const favorite: Favorite = {
          userId: Number(user.id),
          offerId: this.job.id!,
          title: this.job.title,
          company: this.job.company.display_name,
          location: this.job.location.display_name,
          url: this.job.redirect_url,
          dateAdded: new Date()
        };
        this.store.dispatch(addFavorite({ favorite }));
      }
    }).unsubscribe();
  }

  ApplyToJob() {
    const user = this.authService.currentUser();
    if (!user) {
      this.toastService.showWarning('Please login to apply');
      this.router.navigate(['/login']);
      return;
    }

    this.applicationService.checkIfApplied(Number(user.id), this.job.id!).subscribe({
      next: (existingApplications) => {
        if (existingApplications.length > 0) {
          this.toastService.showWarning('You have already applied to this job');
          return;
        }

        const application = {
          userId: user.id,
          offerId: this.job.id!,
          title: this.job.title,
          company: this.job.company.display_name,
          location: this.job.location.display_name,
          url: this.job.redirect_url,
          status: 'pending',
          note: '',
          dateAdded: new Date()
        };

        this.applicationService.createApplication(application as any).subscribe({
          next: () => this.toastService.showSuccess('Application submitted!'),
          error: () => this.toastService.showError('Failed to apply')
        });
      },
      error: () => this.toastService.showError('Error checking application status')
    });
  }
}
