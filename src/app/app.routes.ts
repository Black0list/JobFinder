import { Routes } from '@angular/router';
import {AUTH_ROUTES} from './features/auth/auth.routes';
import {ProfileComponent} from './features/profile/profile.component';
import {AuthGuard} from './core/guards/auth-guard';

export const routes: Routes = [
  ...AUTH_ROUTES,
  { path: "profile", canActivate: [AuthGuard], component: ProfileComponent }
];
