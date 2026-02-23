import {Favorite} from '../../shared/models/favorite.model';
import {createReducer, on} from '@ngrx/store';
import {
  addFavoriteSuccess,
  loadFavorites,
  loadFavoritesFailure,
  loadFavoritesSuccess,
  removeFavoriteSuccess
} from './favorites.actions';


export interface FavoritesState {
  favorites: Favorite[];
  loading: boolean;
  error: string | null;
}

export const initialState: FavoritesState = {
  favorites: [],
  loading: false,
  error: null
}

export const favoritesReducer = createReducer(
  initialState,

  on(loadFavorites, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(loadFavoritesSuccess, (state, { favorites }) => ({
    ...state,
    favorites,
    loading: false
  })),

  on(loadFavoritesFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false
  })),

  on(addFavoriteSuccess, (state, { favorite }) => ({
    ...state,
    favorites: [...state.favorites, favorite]
  })),

  on(removeFavoriteSuccess, (state, { favoriteId }) => ({
    ...state,
    favorites: state.favorites.filter(f => f.id != favoriteId)
  }))

);
