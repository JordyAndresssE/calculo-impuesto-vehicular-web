import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VehiculoService } from './services/vehiculo.service';
import { Vehiculo, VehiculoCrear } from './models/vehiculo.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  vehiculos: Vehiculo[] = [];
  vehiculo: VehiculoCrear = { placa: '', valor_comercial: 0, fabricacion: 2024, marca: '', propietario: '' };
  mensaje = '';

  constructor(private svc: VehiculoService) { }

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.svc.obtenerVehiculos().subscribe({
      next: (res) => this.vehiculos = res.vehiculos,
      error: () => this.mensaje = 'Error al cargar'
    });
  }

  guardar() {
    this.svc.crearVehiculo(this.vehiculo).subscribe({
      next: () => {
        this.mensaje = 'Guardado';
        this.vehiculo = { placa: '', valor_comercial: 0, fabricacion: 2024, marca: '', propietario: '' };
        this.cargar();
      },
      error: () => this.mensaje = 'Error al guardar'
    });
  }
}
