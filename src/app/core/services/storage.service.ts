import { Injectable } from '@angular/core';
import { User } from '../../shared/models/user.model';

@Injectable({ providedIn: 'root' })
export class StorageService {

  private KEY = 'auth_user';

  saveUser(user: User) {
    localStorage.setItem(this.KEY, JSON.stringify(user));
  }

  getUser(): User | null {
    const data = localStorage.getItem(this.KEY);
    return data ? JSON.parse(data) : null;
  }

  clear() {
    localStorage.removeItem(this.KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getUser();
  }
}
