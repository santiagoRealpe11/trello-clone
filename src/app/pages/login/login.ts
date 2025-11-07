import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormsModule , Validators } from '@angular/forms';
import { Btn } from '../../modules/shared/components/button/btn';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, Btn],
  templateUrl: './login.html',
})
export class Login {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      remember: [false],
    });
  }

  // Getter rápido para facilitar acceso desde el template
  get email() {
    return this.form.get('email');
  }

  get password() {
    return this.form.get('password');
  }

  // Método para validar email
  isEmailValid(): boolean {
    return this.email?.valid || false;
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Login:', this.form.value);
      // Aquí iría la lógica de login real (servicio HTTP, etc)
    } else {
      this.form.markAllAsTouched();
    }
  }
}
