import { Component } from '@angular/core';
import { Background } from '../../components/background/background';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { ForgotPasswordForm } from '../../components/forgot-password-form/forgot-password-form';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [Background, Header, Footer, ForgotPasswordForm],
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {}
