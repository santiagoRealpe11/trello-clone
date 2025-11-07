import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Btn } from '../../../../components/btn/btn';

@Component({
  selector: 'app-forgot-password-form',
  standalone: true,
  imports: [Btn, ReactiveFormsModule],
  templateUrl: './forgot-password-form.html'
})
export class ForgotPasswordForm {
  form: FormGroup;
  status: string = 'init';
  emailSent = false;

  constructor(private formBuilder: FormBuilder) { 
    this.form = this.formBuilder.nonNullable.group({
      email: ['', [Validators.email, Validators.required]],
    });
  }

  // Getter para acceder fácilmente al control
  get emailControl() {
    return this.form.controls['email'];
  }

  sendLink() {
    if (this.form.valid) {
      this.status = 'loading';
      const email = this.form.value.email;
      console.log('Sending recovery link to:', email);
      // TODO: Connect
      setTimeout(() => {
        this.status = 'success';
        this.emailSent = true;
      }, 2000);
    } else {
      this.form.markAllAsTouched();
    }
  }
}