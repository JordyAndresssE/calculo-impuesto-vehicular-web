import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VehiculoCrear, VehiculoResponse, VehiculosResponse } from '../models/vehiculo.model';

@Injectable({
    providedIn: 'root'
})
export class VehiculoService {
    private url = 'http://localhost:8000';

    constructor(private http: HttpClient) { }

    obtenerVehiculos(): Observable<VehiculosResponse> {
        return this.http.get<VehiculosResponse>(`${this.url}/vehiculos`);
    }

    crearVehiculo(v: VehiculoCrear): Observable<VehiculoResponse> {
        return this.http.post<VehiculoResponse>(`${this.url}/vehiculos`, v);
    }
}
