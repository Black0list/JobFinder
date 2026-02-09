import { Component } from '@angular/core';
import {AuthService} from '../../../core/services/auth.service';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  error = '';
  LoginForm: FormGroup;

  constructor(private authService: AuthService, private formBuilder: FormBuilder, private router: Router) {
    this.LoginForm = this.formBuilder.group({
      email : ['', [Validators.required, Validators.email]],
      password : ['', [Validators.required, Validators.minLength(6)]]
    });
  }


  submit() {
    if(this.LoginForm.invalid) return;

    const { email, password } = this.LoginForm.value;

    this.authService.login(email, password)
      .subscribe({
        next : value => {
          this.router.navigateByUrl('/profile')
        },
        error : err => {
          this.error = err;
        }
      })
  }
}
