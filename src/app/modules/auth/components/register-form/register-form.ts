import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { Btn } from '../../../shared/components/button/btn';
import { CustomValidators } from '../../../../utils/validators';

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [ReactiveFormsModule, FontAwesomeModule, Btn],
  templateUrl: './register-form.html',
})
export class RegisterForm {
  form: FormGroup;
  status: string = 'init';
  showConfirmPassword = false;

  faEye = faEye;
  faEyeSlash = faEyeSlash;

  constructor(private formBuilder: FormBuilder) {
    this.form = this.formBuilder.nonNullable.group(
      {
        name: ['', [Validators.required]],
        email: ['', [Validators.email, Validators.required]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required, Validators.minLength(6)]],
      },
      {
        validators: CustomValidators.MatchValidator('password', 'confirmPassword'),
      }
    );
  }

  register() {
    if (this.form.valid) {
      this.status = 'loading';
      const { name, email, password } = this.form.getRawValue();
      console.log('Register:', name, email, password);
      // TODO: connect backend
    } else {
      this.form.markAllAsTouched();
    }
  }
}
