import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ConfiguracionService } from '../../services/configuracion';

@Component({
  selector: 'app-configuraciones',
  templateUrl: './configuraciones.component.html',
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class ConfiguracionesComponent implements OnInit {
  permitirBorrar: boolean = false;
  
  constructor(private configService: ConfiguracionService) {}
  async ngOnInit() { 
    this.permitirBorrar = await this.configService.getPermitirBorrar();
  }

  async guardarAjuste() {
    await this.configService.setPermitirBorrar(this.permitirBorrar);
  }
}