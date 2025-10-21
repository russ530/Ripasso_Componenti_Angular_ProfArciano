import { Component, signal } from '@angular/core';
import { Componente1 } from './componente1/componente1';
import { Essercizio1 } from './essercizio1/essercizio1';
import { CommonModule } from '@angular/common';
import { Essercizio2 } from './essercizio2/essercizio2';
import { Essercizio3 } from './essercizio3/essercizio3';
import { Post } from './post/post';
@Component({
  selector: 'app-root',
  imports: [Componente1, Essercizio1,CommonModule, Essercizio2, Essercizio3, Post],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  messaggio = 'Ciao dal componente padre!';
  //array di post va messo nell'app.ts
// Aggiungi queste proprietà alla classe App esistente:

// Array di post per il riutilizzo del componente
// Aggiungi queste proprietà alla classe App esistente:

// Array di post
posts = [
  {
    titolo: 'Introduzione ad Angular',
    testo: 'Angular è un framework moderno'
  },
  {
    titolo: 'Componenti Reactivi',
    testo: 'I componenti sono il cuore di Angular'
  },
  {
    titolo: 'TypeScript',
    testo: 'TS migliora JS'
  },
  {
    titolo: 'Servizi',
    testo: 'I servizi gestiscono la logica'
  },
  {
    titolo: 'HTTP Client',
    testo: 'Per chiamate API'
  }
];

// Filtro per post con massimo 20 caratteri
get postFiltrati() {
  return this.posts.filter(post => post.testo.length <= 20);
}

// Contatore post visualizzati
get numeroPostVisualizzati(): number {
  return this.postFiltrati.length;
}
}