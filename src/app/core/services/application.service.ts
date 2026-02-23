import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Application } from '../../shared/models/application.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private API = `${environment.apiUrl}/applications`;

  constructor(private http: HttpClient) {}

  getApplicationsByUser(userId: number): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.API}?userId=${userId}`);
  }

  createApplication(application: Application): Observable<Application> {
    return this.http.post<Application>(this.API, application);
  }

  deleteApplication(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }

  checkIfApplied(userId: number, offerId: number): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.API}?userId=${userId}&offerId=${offerId}`);
  }

  updateApplicationStatus(id: number, status: string): Observable<Application> {
    return this.http.patch<Application>(`${this.API}/${id}`, { status });
  }
}
