import { Component } from '@angular/core';
import { Background } from '../../components/background/background';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { RecoveryForm } from '../../components/recovery-form/recovery-form';

@Component({
  selector: 'app-recovery',
  standalone: true,
  imports: [Background, Header, Footer, RecoveryForm],
  templateUrl: './recovery.html', // ← Cambia de .component.html a .html
})
export class Recovery {}
