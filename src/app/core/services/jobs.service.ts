import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from '../../../environments/environment';

@Injectable({ providedIn: 'root'})
export class JobsService{

  private API = `${environment.adzuna.fullUrl}`;
  constructor(private http: HttpClient) {}

  getJobs(page : number){
    return this.http.get(this.API.replace("{{page}}", String(page)));
  }


}
