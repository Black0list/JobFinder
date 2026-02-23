import { Routes } from '@angular/router';
import {AUTH_ROUTES} from './features/auth/auth.routes';
import {ProfileComponent} from './features/profile/profile.component';
import {AuthGuard} from './core/guards/auth-guard';
import {JobsComponent} from './features/jobs/jobs.component';
import {ApplicationsComponent} from './features/applications/applications.component';
import {FavoritesComponent} from './features/favorites/favorites.component';

export const routes: Routes = [
  ...AUTH_ROUTES,
  { path: '', redirectTo: 'jobs', pathMatch: 'full' },
  { path: "profile", canActivate: [AuthGuard], component: ProfileComponent },
  { path: "favorites", canActivate: [AuthGuard], component: FavoritesComponent },
  { path: "jobs",  component: JobsComponent },
  { path: "applications", canActivate: [AuthGuard], component: ApplicationsComponent}
];
