import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {StorageService} from './storage.service';
import {User} from '../../shared/models/user.model';
import {environment} from '../../../environments/environment';
import { BehaviorSubject, map, Observable } from 'rxjs';
import {Router} from '@angular/router';

@Injectable({ providedIn: 'root'})
export class AuthService {

  private API = environment.apiUrl+'/users';
  private userSubject!: BehaviorSubject<User | null>;
  user$!: Observable<User | null>;

  private constructor(private http: HttpClient, private storage: StorageService, private router: Router) {
    const user = this.storage.getUser();
    this.userSubject = new BehaviorSubject<User | null>(user);
    this.user$ = this.userSubject.asObservable();
  }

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

          const user = users[0];
          this.storage.saveUser(user);
          this.userSubject.next(user);
          return user;
        })
      )
  }

  logout() {
    this.storage.clear();
    this.userSubject.next(null);
    this.router.navigate(['/login']);
  }

  currentUser(): User | null {
    return this.userSubject.value;
  }

  isAuthenticated(){
    return !!this.userSubject.value;
  }

  updateUser(user: User) {
    this.storage.saveUser(user); // make sure storage is in sync
    this.userSubject.next(user); // emit new user to all subscribers
  }
}
