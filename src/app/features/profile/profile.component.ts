import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {User} from '../../shared/models/user.model';
import {ToastService} from '../../core/services/toast.service';
import {NgClass} from '@angular/common';
import {ToastContainerComponent} from '../../shared/toast/toast.component';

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

  profileForm! : FormGroup;
  user!: User;

  constructor(private http: HttpClient, private router: Router, private formBuilder: FormBuilder, private toast: ToastService) {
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
      password: ['', Validators.minLength(6)]
    });

    this.toast.showInfo("Welcome Back : "+this.user.firstName)
  }

  protected deleteAccount() {

  }

  protected updateProfile() {
    this.toast.showError('Veuillez remplir correctement tous les champs.');
  }
}
