import { Component, inject, OnInit } from '@angular/core';
import { FavoriteItemComponent } from '../favorite-item/favorite-item.component';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { selectAllFavorites, loadFavorites, removeFavorite } from '../../store/favorites';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-favorites',
  imports: [
    FavoriteItemComponent
  ],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.css',
})
export class FavoritesComponent implements OnInit {
  private store = inject(Store);
  private authService = inject(AuthService);

  favorites = toSignal(this.store.select(selectAllFavorites), { initialValue: [] });

  ngOnInit() {
    const user = this.authService.currentUser();
    if (user) {
      this.store.dispatch(loadFavorites({ userId: Number(user.id) }));
    }
  }

  removeFavorite(id: string) {
    this.store.dispatch(removeFavorite({ favoriteId: id }));
  }
}
