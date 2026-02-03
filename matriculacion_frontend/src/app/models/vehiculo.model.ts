export interface VehiculoCrear {
    placa: string;
    valor_comercial: number;
    fabricacion: number;
    marca: string;
    propietario: string;
}

export interface Vehiculo {
    id: number;
    placa: string;
    valor_comercial: number;
    fabricacion: number;
    marca: string;
    propietario: string;
    impuesto: number;
    codigo_revision: string;
}

export interface VehiculosResponse {
    vehiculos: Vehiculo[];
}

export interface VehiculoResponse {
    mensaje: string;
    vehiculo: Vehiculo;
}
