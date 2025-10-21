import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-essercizio3',
  imports: [CommonModule, FormsModule],
  templateUrl: './essercizio3.html',
  styleUrl: './essercizio3.css'
})
export class Essercizio3 {

  // Array per memorizzare gli studenti
  studenti: {nome: string, voto: number}[] = [
    { nome: 'Marco Rossi', voto: 28 },
    { nome: 'Laura Bianchi', voto: 30 },
    { nome: 'Giuseppe Verdi', voto: 25 },
    { nome: 'Anna Neri', voto: 27 }
  ];

  // Input per il nuovo studente
  nuovoStudenteNome = '';
  nuovoStudenteVoto: number | null = null;

  // Metodo per aggiungere uno studente
  aggiungiStudente() {
    if (this.nuovoStudenteNome.trim() && this.nuovoStudenteVoto && this.nuovoStudenteVoto >= 18 && this.nuovoStudenteVoto <= 30) {
      this.studenti.push({
        nome: this.nuovoStudenteNome.trim(),
        voto: this.nuovoStudenteVoto
      });
      
      // Reset degli input
      this.nuovoStudenteNome = '';
      this.nuovoStudenteVoto = null;
    }
  }

  // Metodo per rimuovere uno studente
  rimuoviStudente(index: number) {
    this.studenti.splice(index, 1);
  }

  // Metodo per calcolare la media dei voti
  get mediaVoti(): number {
    if (this.studenti.length === 0) return 0;
    const somma = this.studenti.reduce((acc, studente) => acc + studente.voto, 0);
    return Math.round((somma / this.studenti.length) * 100) / 100;
  }

  // Metodo per ottenere il colore in base al voto
  getColoreVoto(voto: number): string {
    if (voto < 22) return 'table-danger';
    if (voto < 27) return 'table-warning';
    return 'table-success';
  }

  // Metodo per ottenere il testo dello stato in base al voto
  getStatoVoto(voto: number): string {
    if (voto < 22) return 'Sufficiente';
    if (voto < 27) return 'Buono';
    return 'Eccellente';
  }

  // Metodo per verificare se il form è valido
  get formValido(): boolean {
    return this.nuovoStudenteNome.trim().length > 0 && 
           this.nuovoStudenteVoto !== null && 
           this.nuovoStudenteVoto >= 18 && 
           this.nuovoStudenteVoto <= 30;
  }
}
