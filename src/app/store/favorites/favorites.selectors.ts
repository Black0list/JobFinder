import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FavoritesState } from './favorites.reducer';

export const selectFavoritesState = createFeatureSelector<FavoritesState>('favorites');

export const selectAllFavorites = createSelector(
  selectFavoritesState,
  (state) => state?.favorites ?? []
);

export const selectFavoritesLoading = createSelector(
  selectFavoritesState,
  (state) => state?.loading ?? false
);

export const selectFavoriteByOfferId = (offerId: number) => createSelector(
  selectAllFavorites,
  (favorites) => favorites.find(f => f.offerId === offerId)
);
