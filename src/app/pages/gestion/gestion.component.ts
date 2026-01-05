import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Citas, Cita } from '../../services/citas';
import { CitaCardComponent } from '../../components/cita-card/cita-card.component';

@Component({
  selector: 'app-gestion',
  templateUrl: './gestion.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule, CitaCardComponent]
})
export class GestionComponent implements OnInit {
  fg: FormGroup;
  listaCitas: Cita[] = [];

  constructor(private fb: FormBuilder, private citasService: Citas) {
    this.fg = this.fb.group({
      'frase': ['', [Validators.required, Validators.minLength(5)]],
      'autor': ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  async ngOnInit() {
    await this.actualizarLista();
  }

  async actualizarLista() {
    this.listaCitas = await this.citasService.getCitas();
  }

  async guardarCita() {
    if (this.fg.valid) {
      await this.citasService.agregarCita(this.fg.value);
      this.fg.reset();
      await this.actualizarLista();
    }
  }

  async eliminar(id: number) {
    await this.citasService.eliminarCita(id);
    await this.actualizarLista();
  }
}