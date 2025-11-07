import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Btn } from '../../../shared/components/button/btn';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Btn],
  templateUrl: './register.html',
})
export class Register {
  form!: FormGroup; // declaramos sin inicializar todavía

  constructor(private fb: FormBuilder) {
    this.createForm();
  }

  // método para crear el formulario
  private createForm() {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  get email() {
    return this.form.get('email');
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Registro:', this.form.value);
      // Aquí va la lógica del registro (enviar al backend, etc.)
    } else {
      this.form.markAllAsTouched();
    }
  }
}
