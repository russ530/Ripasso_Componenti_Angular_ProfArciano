import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-essercizio1',
  imports: [CommonModule],
  templateUrl: './essercizio1.html',
  styleUrl: './essercizio1.css'
})
export class Essercizio1 {
boolMessaggio = true;
mostraMessaggio(){
this.boolMessaggio = !this.boolMessaggio;
}
}
