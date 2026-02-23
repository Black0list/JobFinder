import { createAction, props } from '@ngrx/store';
import { Favorite } from '../../shared/models/favorite.model';

// load

export const loadFavorites = createAction(
  '[Favorite] Load Favorites',
  props<{ userId: number }>()
);

export const loadFavoritesSuccess = createAction(
  '[Favorite] Load Favorites Success',
  props<{ favorites: Favorite[] }>()
);

export const loadFavoritesFailure = createAction(
  '[Favorite] Load Favorites Failure',
  props<{ error: string }>()
);

// add

export const addFavorite = createAction(
  '[Favorite] Add Favorite',
  props<{ favorite: Favorite }>()
);

export const addFavoriteSuccess = createAction(
  '[Favorite] Add Favorite Success',
  props<{ favorite: Favorite }>()
);

export const addFavoriteFailure = createAction(
  '[Favorite] Add Favorite Failure',
  props<{ error: string }>()
);

// remove

export const removeFavorite = createAction(
  '[Favorite] Remove Favorite',
  props<{ favoriteId: string }>()
);

export const removeFavoriteSuccess = createAction(
  '[Favorite] Remove Favorite Success',
  props<{ favoriteId: string }>()
);

export const removeFavoriteFailure = createAction(
  '[Favorite] Remove Favorite Failure',
  props<{ error: string }>()
);


