import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye, faEyeSlash, faPen } from '@fortawesome/free-solid-svg-icons';
import { Btn } from '../../../shared/components/button/btn';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FontAwesomeModule, Btn],
  templateUrl: './login-form.html',
})
export class LoginForm {
  form: FormGroup;
  status: string = 'init';
  showPassword = false;

  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faPen = faPen;

  constructor(private formBuilder: FormBuilder) {
    this.form = this.formBuilder.nonNullable.group({
      email: ['', [Validators.email, Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get emailControl() {
    return this.form.controls['email'];
  }

  get passwordControl() {
    return this.form.controls['password'];
  }

  doLogin() {
    if (this.form.valid) {
      this.status = 'loading';
      const { email, password } = this.form.getRawValue();
      console.log('Login:', email, password);
      // TODO: conectar con backend
    } else {
      this.form.markAllAsTouched();
    }
  }
}
