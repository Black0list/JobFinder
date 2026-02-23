import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ToastService } from '../../core/services/toast.service';
import { catchError, map, mergeMap, of, tap } from 'rxjs';
import {
  addFavorite, addFavoriteFailure,
  addFavoriteSuccess,
  loadFavorites,
  loadFavoritesFailure,
  loadFavoritesSuccess, removeFavorite, removeFavoriteFailure, removeFavoriteSuccess
} from './favorites.actions';
import {FavoriteService} from '../../core/services/favorite';

@Injectable()
export class FavoritesEffects {
  private actions$ = inject(Actions);
  private favoriteService = inject(FavoriteService);
  private toastService = inject(ToastService);

  loadFavorites$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadFavorites),
      mergeMap(({ userId }) =>
        this.favoriteService.getFavoritesByUser(userId).pipe(
          map(favorites => loadFavoritesSuccess({ favorites })),
          catchError(error => of(loadFavoritesFailure({ error: error.message })))
        )
      )
    )
  );

  addFavorite$ = createEffect(() =>
    this.actions$.pipe(
      ofType(addFavorite),
      mergeMap(({ favorite }) =>
        this.favoriteService.addFavorite(favorite).pipe(
          map(newFavorite => addFavoriteSuccess({ favorite: newFavorite })),
          catchError(error => of(addFavoriteFailure({ error: error.message })))
        )
      )
    )
  );

  addFavoriteSuccess$ = createEffect(() =>
      this.actions$.pipe(
        ofType(addFavoriteSuccess),
        tap(() => this.toastService.showSuccess('Added to favorites'))
      ),
    { dispatch: false }
  );

  removeFavorite$ = createEffect(() =>
    this.actions$.pipe(
      ofType(removeFavorite),
      mergeMap(({ favoriteId }) =>
        this.favoriteService.removeFavorite(favoriteId).pipe(
          map(() => removeFavoriteSuccess({ favoriteId })),
          catchError(error => of(removeFavoriteFailure({ error: error.message })))
        )
      )
    )
  );

  removeFavoriteSuccess$ = createEffect(() =>
      this.actions$.pipe(
        ofType(removeFavoriteSuccess),
        tap(() => this.toastService.showSuccess('Removed from favorites'))
      ),
    { dispatch: false }
  );
}
