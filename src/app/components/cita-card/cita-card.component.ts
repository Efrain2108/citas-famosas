import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Cita } from '../../services/citas'; 

@Component({
  selector: 'app-cita-card',
  templateUrl: './cita-card.component.html',
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class CitaCardComponent {
  
  @Input() cita!: Cita;

 
   @Output() borrarCita = new EventEmitter<number>();

  onEliminar() {
    if (this.cita.id !== undefined) {
      this.borrarCita.emit(this.cita.id);
    }
  }
}