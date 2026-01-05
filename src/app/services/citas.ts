import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';

export interface Cita {
  id?: number;
  frase: string;
  autor: string;
}

@Injectable({
  providedIn: 'root'
})
export class Citas {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  private db!: SQLiteDBConnection;
  private isReady: boolean = false;

  constructor() { }

  async iniciarPlugin() {
  try {
    // 1. ESPERA DE SEGURIDAD: Damos 2 segundos para que el navegador cargue jeep-sqlite
    await new Promise(resolve => setTimeout(resolve, 2000)); 

    const element = document.querySelector('jeep-sqlite');
    if (element) {
      await customElements.whenDefined('jeep-sqlite');
    }

    
    this.db = await this.sqlite.createConnection('citas_final_v10', false, 'no-encryption', 1, false);
    await this.db.open();
      
      const schema = `CREATE TABLE IF NOT EXISTS citas (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        frase TEXT NOT NULL, 
        autor TEXT NOT NULL
      );`;
      await this.db.execute(schema);

    
      const res = await this.db.query('SELECT COUNT(*) as count FROM citas;');
      const count = res.values?.[0]?.count ?? 0;

      if (count === 0) {
        await this.db.run('INSERT INTO citas (frase, autor) VALUES (?, ?)', ['El éxito consiste en obtener lo que se desea.', 'Ralph Waldo Emerson']);
        await this.db.run('INSERT INTO citas (frase, autor) VALUES (?, ?)', ['Ningún viento es bueno para el barco que no sabe adónde va.', 'Séneca']);
      }
      
      this.isReady = true;
      console.log("¡Base de datos SQLite lista con datos iniciales!");
    } catch (e) {
      console.error("Error crítico en la base de datos:", e);
    }
  }

  async getCitas(): Promise<Cita[]> {
    if (!this.isReady) await this.iniciarPlugin();
    const res = await this.db.query('SELECT * FROM citas;');
    return res.values || [];
  }

  async getCitaAleatoria(): Promise<Cita | null> {
    if (!this.isReady) await this.iniciarPlugin();
    const res = await this.db.query('SELECT * FROM citas ORDER BY RANDOM() LIMIT 1;');
    return (res.values && res.values.length > 0) ? res.values[0] : null;
  }

  async agregarCita(nueva: Cita) {
    if (!this.isReady) await this.iniciarPlugin();
    await this.db.run('INSERT INTO citas (frase, autor) VALUES (?, ?);', [nueva.frase, nueva.autor]);
  }

  async eliminarCita(id: number) {
    if (!this.isReady) await this.iniciarPlugin();
    await this.db.run('DELETE FROM citas WHERE id = ?;', [id]);
  }
}