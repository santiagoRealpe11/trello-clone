import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Btn } from '../../../shared/components/button/btn';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Btn],
  templateUrl: './login.html',
})
export class Login {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [false],
    });
  }

  get f() {
    return this.form.controls;
  }

  isEmailValid(): boolean {
    return this.f['email'].valid && this.f['email'].touched;
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Login:', this.form.value);
      // Aquí puedes agregar la lógica real de login
    } else {
      this.form.markAllAsTouched();
    }
  }
}
