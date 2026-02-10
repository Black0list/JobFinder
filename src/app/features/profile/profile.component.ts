import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {User} from '../../shared/models/user.model';
import {ToastService} from '../../core/services/toast.service';
import {NgClass} from '@angular/common';
import {ToastContainerComponent} from '../../shared/toast/toast.component';
import {environment} from '../../../environments/environment';
import {AuthService} from '../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  imports: [
    NgClass,
    ToastContainerComponent,
    ReactiveFormsModule
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {

  private API = environment.apiUrl+"/users"
  profileForm! : FormGroup;
  user!: User;

  constructor(private http: HttpClient, private router: Router, private formBuilder: FormBuilder, private toast: ToastService, private authService: AuthService) {
    const storedUser = localStorage.getItem("auth_user");

    if (!storedUser) {
      this.router.navigateByUrl('/login');
      console.log("redirected")
      return;
    }

    this.user = JSON.parse(storedUser);

    this.profileForm = this.formBuilder.group({
      firstName: [this.user.firstName || '', Validators.required],
      lastName: [this.user.lastName || '', Validators.required],
      email: [this.user.email || '', [Validators.required, Validators.email]],
      password: ['', [Validators.minLength(6)]]
    });
  }

  deleteAccount() {
    if (!confirm('Are You sure ?')) return;

    this.http.delete(`${this.API}/${this.user.id}`).subscribe({
      next: () => {
        localStorage.removeItem('auth_user');
        this.toast.showInfo('Account deleted');
        this.authService.logout();
        this.router.navigateByUrl('/login');
      },
      error: () => {
        this.toast.showError('Error Occurred while deleting');
      }
    });
  }

  updateProfile() {
    if(this.profileForm.invalid){
      this.toast.showError('Fill the fields correctly!');
      return;
    }

    const updatedUser: User = this.profileForm.value;
    updatedUser.id = this.user.id;


    if(!updatedUser.password){
      updatedUser.password = this.user.password;
    }

    this.http.put(`${this.API}/${this.user.id}`, updatedUser).subscribe({
      next: () => {
        this.authService.updateUser(updatedUser);
        this.toast.showSuccess("Profile updated Successfully");
      },
      error: () => {
        this.toast.showError("Something went wrong cant update profile")
      }
    })
  }
}
