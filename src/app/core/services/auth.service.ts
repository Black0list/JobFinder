import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {StorageService} from './storage.service';
import {User} from '../../shared/models/user.model';
import {environment} from '../../../environments/environment';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root'})
export class AuthService {

  private API = environment.apiUrl+'/users';

  private constructor(private http: HttpClient, private storage: StorageService) {}

  register(user: User){
    return this.http.post<User>(this.API, user);
  }

  login(email : string, password: string){
    return this.http.get<User[]>(`${this.API}?email=${email}&password=${password}`)
      .pipe(
        map(users => {
          if(!users.length){
            throw new Error("Invalid Credentials");
          }

          this.storage.saveUser(users[0]);
          return users[0];
        })
      )
  }

  logout() {
    this.storage.clear();
  }

  get currentUser() {
    return this.storage.getUser();
  }

}
