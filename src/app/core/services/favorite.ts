import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Favorite} from '../../shared/models/favorite.model';

@Injectable({
  providedIn: 'root',
})
export class FavoriteService {

  private API = `${environment.apiUrl}/favoritesOffers`;

  constructor(private http: HttpClient) {}

  getFavoritesByUser(userId: number){
    return this.http.get<Favorite[]>(`${this.API}?userId=${userId}`)
  }

  addFavorite(favorite: Favorite){
    return this.http.post<Favorite>(`${this.API}`, favorite)
  }

  removeFavorite(id: string){
    return this.http.delete(`${this.API}/${id}`);
  }

  checkIfFavorite(userId: string, offerId: number) {
    return this.http.get<Favorite[]>(`${this.API}?userId=${userId}&offerId=${offerId}`);
  }
}
