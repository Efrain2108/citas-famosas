import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { Citas, Cita } from '../../services/citas';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule]
})
export class InicioComponent implements OnInit {
  citaActual: Cita | null = null;

  constructor(private citasService: Citas) { }

  async ngOnInit() {
    await this.citasService.iniciarPlugin();
    this.citaActual = await this.citasService.getCitaAleatoria();
  }
}