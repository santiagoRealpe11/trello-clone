import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Btn } from '../../../shared/components/button/btn';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { CustomValidators } from '../../../../utils/validators';

@Component({
  selector: 'app-recovery-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Btn, FontAwesomeModule],
  templateUrl: './recovery-form.html',
})
export class RecoveryForm implements OnInit {
  // icons
  faEye = faEye;
  faEyeSlash = faEyeSlash;

  // toggles para mostrar/ocultar contraseña
  showPassword = false;           // ← AÑADIDO: evita los errores en el template
  showConfirmPassword = false;    // ya lo necesitábamos antes

  status: 'idle' | 'loading' | 'success' | 'error' = 'idle';

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.form = this.fb.nonNullable.group(
      {
        newPassword: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required, Validators.minLength(6)]],
      },
      {
        validators: CustomValidators.MatchValidator('newPassword', 'confirmPassword'),
      }
    );
  }

  // método invocado por (ngSubmit) en tu template
  recovery() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.status = 'loading';
    const { newPassword } = this.form.getRawValue();
    console.log('Recovery:', newPassword);

    // Simulación de llamada
    setTimeout(() => {
      this.status = 'success';
      console.log('Password updated');
    }, 1200);
  }

  // getters convenientes (opcionales)
  get newPasswordControl() {
    return this.form.controls['newPassword'];
  }

  get confirmPasswordControl() {
    return this.form.controls['confirmPassword'];
  }
}
