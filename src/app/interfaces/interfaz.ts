export interface ITarea {
  id: number;
  titulo: string;
  descripcion: string;
  estado: string;
}

export interface IPersona {
  usuario_id: number;
  cedula: string;
  nombres: string;
  usuario: string;
  clave: string;
  estado: boolean;
  tipo:string;
}

export interface IMenuItem {
  descripcion: string;
  icono: string;
  url: string;
  rol: string;
  submenu?: IMenuItem[]; 
}

//Otras interfaces
interface Defecto {
  defectos_id: number;
  lote_id: number;
  // otros campos si los usas...
}

interface Lote {
  lote_id: number;
  lote_codigo: string;
  // otros campos si los necesitas
}

interface Usuario {
  usuario_id: number;
  usuario_nombre: string;
  usuario_rol: string;
}

interface ControlCalidad {
  c_calidad_id: number;
  lote_id: number;
  usuario_id: number;
  // ...
}

export interface Clasificacion {
  clasificacion_id: number;
  usuario_id: number;
  orden_id: number;
  grupo_id: number;
  maquina_id: number;
  lote_id: number;
  proveedor_id: number;
  tipo_id: number;
  color_id: number;
  coche_id: number;
  clase_id: number;
  corte_id: number;
  talla_id: number;
  peso_id: number;
  glaseo_id: number;
  presentacion_id: number;
  clasificacion_peso_neto: number;
  clasificacion_n_cajas: number;
  clasificacion_libras_netas: number;
  clasificacion_subtotales: number;
  clasificacion_total: number;
  clasificacion_observaciones: string;
  defectos_id: number;
  c_calidad_id: number;
  clasificacion_coche_fecha: string;
  clasificacion_coche_hora: string;
  clasificacion_codigo: string;
}

export interface Masterizado {
  masterizado_id : number;
  lote_id : number;
  clasificacion_id : number;
  usuario_id : number;
  masterizado_fecha : string;
  masterizado_turno : string;
  masterizado_total_libras : number;
  masterizado_total_cajas : number;
  masterizado_total_master : number;
  masterizado_observaciones : string;
}


export interface LiquidacionDetalle {
  talla_descripcion: string;
  orden_descripcion: string;
  presentacion_descripcion: string;
  total_libras: number;
  total_basura: number;
  rendimiento: number;
}

export interface Liquidacion {
  liquidacion_id: number;
  lote_codigo: string;
  liquidacion_rendimiento: number;
  liquidacion_basura: number;
  liquidacion_total_empacado: number;
  liquidacion_fecha: string;
}

export interface LiquidacionConDetalles extends Liquidacion {
  detalles: LiquidacionDetalle[];
}