import { Component, signal } from '@angular/core';
import { Componente1 } from './componente1/componente1';
import { Essercizio1 } from './essercizio1/essercizio1';
import { CommonModule } from '@angular/common';
import { Essercizio2 } from './essercizio2/essercizio2';
@Component({
  selector: 'app-root',
  imports: [Componente1, Essercizio1,CommonModule, Essercizio2],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ripasso_componenti');
}
