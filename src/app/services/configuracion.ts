import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences'; 

@Injectable({
  providedIn: 'root'
})
export class ConfiguracionService {
  private readonly KEY_BORRAR_INICIO = 'permitir_borrar_inicio';

  constructor() { }

  // Guarda el valor (true/false) en el dispositivo 
  async setPermitirBorrar(valor: boolean) {
    await Preferences.set({
      key: this.KEY_BORRAR_INICIO,
      value: JSON.stringify(valor)
    });
  }

  // Recupera el valor guardado 
  async getPermitirBorrar(): Promise<boolean> {
    const { value } = await Preferences.get({ key: this.KEY_BORRAR_INICIO });
    return value ? JSON.parse(value) : false; 
  }
}