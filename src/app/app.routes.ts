import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'loginxd',
    pathMatch: 'full',
  },
  {
    path: 'proveedor/:id',
    loadComponent: () => import('./paginas/RecepcionMateriaPrima/proveedor/proveedor.page').then(m => m.ProveedorPage)
  },
  {
    path: 'proveedores',
    loadComponent: () => import('./paginas/RecepcionMateriaPrima/proveedores/proveedores.page').then(m => m.ProveedoresPage)
  },
  {
    path: 'materiaprima/:id',
    loadComponent: () => import('./paginas/RecepcionMateriaPrima/materiaprima/materiaprima.page').then(m => m.MateriaprimaPage)
  },
  {
    path: 'materiasprimas',
    loadComponent: () => import('./paginas/RecepcionMateriaPrima/materiasprimas/materiasprimas.page').then(m => m.MateriasprimasPage)
  },
  {
    path: 'recepcion-materia-prima',
    loadComponent: () => import('./paginas/RecepcionMateriaPrima/recepcion-materia-prima/recepcion-materia-prima.page').then(m => m.RecepcionMateriaPrimaPage)
  },
  {
    path: 'control-calidad',
    loadComponent: () => import('./paginas/ControlCalidad/control-calidad/control-calidad.page').then(m => m.ControlCalidadPage)
  },
  {
    path: 'masterizado',
    loadComponent: () => import('./paginas/MasterizadoyEmpaque/masterizado/masterizado.page').then(m => m.MasterizadoPage)
  },
  {
    path: 'clasificacion-y-procesamiento',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/clasificacion-y-procesamiento/clasificacion-y-procesamiento.page').then(m => m.ClasificacionYProcesamientoPage)
  },
  {
    path: 'guia',
    loadComponent: () => import('./paginas/guia/guia.page').then(m => m.GuiaPage)
  },
  {
    path: 'info',
    loadComponent: () => import('./paginas/informacion/info/info.page').then(m => m.InfoPage)
  },
  {
    path: 'corte/:id',
    loadComponent: () => import('./paginas/informacion/corte/corte.page').then(m => m.CortePage)
  },
  {
    path: 'cortes',
    loadComponent: () => import('./paginas/informacion/cortes/cortes.page').then(m => m.CortesPage)
  },
  {
    path: 'talla/:id',
    loadComponent: () => import('./paginas/informacion/talla/talla.page').then(m => m.TallaPage)
  },
  {
    path: 'tallas',
    loadComponent: () => import('./paginas/informacion/tallas/tallas.page').then(m => m.TallasPage)
  },
  {
    path: 'maquina/:id',
    loadComponent: () => import('./paginas/informacion/maquina/maquina.page').then(m => m.MaquinaPage)
  },
  {
    path: 'maquinas',
    loadComponent: () => import('./paginas/informacion/maquinas/maquinas.page').then(m => m.MaquinasPage)
  },
  {
    path: 'peso/:id',
    loadComponent: () => import('./paginas/informacion/peso/peso.page').then(m => m.PesoPage)
  },
  {
    path: 'pesos',
    loadComponent: () => import('./paginas/informacion/pesos/pesos.page').then(m => m.PesosPage)
  },
  {
    path: 'liquidaciones-enteros',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/liquidaciones-enteros/liquidaciones-enteros.page').then(m => m.LiquidacionesEnterosPage)
  },
  {
    path: 'liquidacion-entero',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/liquidacion-entero/liquidacion-entero.page').then(m => m.LiquidacionEnteroPage)
  },
  {
    path: 'liquidacion-cola',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/liquidacion-cola/liquidacion-cola.page').then(m => m.LiquidacionColaPage)
  },
  {
    path: 'liquidaciones-colas',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/liquidaciones-colas/liquidaciones-colas.page').then(m => m.LiquidacionesColasPage)
  },
  {
    path: 'controles-coches',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/controles-coches/controles-coches.page').then(m => m.ControlesCochesPage)
  },
  {
    path: 'control-coche',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/control-coche/control-coche.page').then(m => m.ControlCochePage)
  },
  {
    path: 'orden/:id',
    loadComponent: () => import('./paginas/orden/orden.page').then(m => m.OrdenPage)
  },
  {
    path: 'ordenes',
    loadComponent: () => import('./paginas/ordenes/ordenes.page').then(m => m.OrdenesPage)
  },
  {
    path: 'valores-agregados',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/valores-agregados/valores-agregados.page').then(m => m.ValoresAgregadosPage)
  },
  {
    path: 'valor-agregado',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/valor-agregado/valor-agregado.page').then(m => m.ValorAgregadoPage)
  },
  {
    path: 'descabezado',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/descabezado/descabezado.page').then(m => m.DescabezadoPage)
  },
  {
    path: 'descabezados',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/descabezados/descabezados.page').then(m => m.DescabezadosPage)
  },
  {
    path: 'pelado',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/pelado/pelado.page').then(m => m.PeladoPage)
  },
  {
    path: 'pelados',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/pelados/pelados.page').then(m => m.PeladosPage)
  },
  {
    path: 'pantalla-vacia',
    loadComponent: () => import('./paginas/pantalla-vacia/pantalla-vacia.page').then(m => m.PantallaVaciaPage)
  },
  {
    path: 'gerencia',
    loadComponent: () => import('./paginas/gerencia/gerencia.page').then(m => m.GerenciaPage)
  },
  {
    path: 'chofer/:id',
    loadComponent: () => import('./paginas/ChoferesyVehiculos/chofer/chofer.page').then(m => m.ChoferPage)
  },
  {
    path: 'choferes',
    loadComponent: () => import('./paginas/ChoferesyVehiculos/choferes/choferes.page').then(m => m.ChoferesPage)
  },
  {
    path: 'vehiculo/:id',
    loadComponent: () => import('./paginas/ChoferesyVehiculos/vehiculo/vehiculo.page').then(m => m.VehiculoPage)
  },
  {
    path: 'vehiculos',
    loadComponent: () => import('./paginas/ChoferesyVehiculos/vehiculos/vehiculos.page').then(m => m.VehiculosPage)
  },
  {
    path: 'peso-promedio/:id',
    loadComponent: () => import('./paginas/RecepcionMateriaPrima/peso-promedio/peso-promedio.page').then(m => m.PesoPromedioPage)
  },
  {
    path: 'pesos-promedios',
    loadComponent: () => import('./paginas/RecepcionMateriaPrima/pesos-promedios/pesos-promedios.page').then(m => m.PesosPromediosPage)
  },
  {
    path: 'listas',
    loadComponent: () => import('./paginas/listas/listas.page').then(m => m.ListasPage)
  },
  {
    path: 'defectos',
    loadComponent: () => import('./paginas/ControlCalidad/defectos/defectos.page').then(m => m.DefectosPage)
  },
  {
    path: 'defecto/:id',
    loadComponent: () => import('./paginas/ControlCalidad/defecto/defecto.page').then(m => m.DefectoPage)
  },
  {
    path: 'lote/:id',
    loadComponent: () => import('./paginas/RecepcionMateriaPrima/lote/lote.page').then(m => m.LotePage)
  },
  {
    path: 'lotes',
    loadComponent: () => import('./paginas/RecepcionMateriaPrima/lotes/lotes.page').then(m => m.LotesPage)
  },
  {
    path: 'usuario/:id',
    loadComponent: () => import('./paginas/usuario/usuario.page').then(m => m.UsuarioPage)
  },
  {
    path: 'usuarios',
    loadComponent: () => import('./paginas/usuarios/usuarios.page').then(m => m.UsuariosPage)
  },
  {
    path: 'defectos-lotes/:id',
    loadComponent: () => import('./paginas/ControlCalidad/defectos-lotes/defectos-lotes.page').then(m => m.DefectosLotesPage)
  },
  {
    path: 'mostrar-analisis',
    loadComponent: () => import('./paginas/ControlCalidad/mostrar-analisis/mostrar-analisis.page').then(m => m.MostrarAnalisisPage)
  },
  {
    path: 'registrar-analisis/:id',
    loadComponent: () => import('./paginas/ControlCalidad/registrar-analisis/registrar-analisis.page').then(m => m.RegistrarAnalisisPage)
  },
  {
    path: 'mostrar-analisis-detalle/:id',
    loadComponent: () => import('./paginas/ControlCalidad/mostrar-analisis-detalle/mostrar-analisis-detalle.page').then(m => m.MostrarAnalisisDetallePage)
  },
  {
    path: 'mostrar-clasificacion',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/mostrar-clasificacion/mostrar-clasificacion.page').then(m => m.MostrarClasificacionPage)
  },
  {
    path: 'mostrar-clasificacion-detalle/:id',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/mostrar-clasificacion-detalle/mostrar-clasificacion-detalle.page').then(m => m.MostrarClasificacionDetallePage)
  },
  {
    path: 'registrar-clasificacion/:id',
    loadComponent: () => import('./paginas/ClasificacionyProcesamiento/registrar-clasificacion/registrar-clasificacion.page').then(m => m.RegistrarClasificacionPage)
  },
  {
    path: 'lote',
    loadComponent: () => import('./paginas/informacion/lote/lote.page').then(m => m.LotePage)
  },
  {
    path: 'lotes',
    loadComponent: () => import('./paginas/informacion/lotes/lotes.page').then(m => m.LotesPage)
  },
  {
    path: 'defecto/:id',
    loadComponent: () => import('./paginas/informacion/defecto/defecto.page').then(m => m.DefectoPage)
  },
  {
    path: 'defectos',
    loadComponent: () => import('./paginas/informacion/defectos/defectos.page').then(m => m.DefectosPage)
  },

  //Verificar
  {
    path: 'registrar-masterizado',
    loadComponent: () => import('./paginas/MasterizadoyEmpaque/registrar-masterizado/registrar-masterizado.page').then(m => m.RegistrarMasterizadoPage)
  },//Verificar

  {
    path: 'registrar-masterizado/:id',
    loadComponent: () => import('./paginas/MasterizadoyEmpaque/registrar-masterizado/registrar-masterizado.page').then(m => m.RegistrarMasterizadoPage)
  },
  {
    path: 'mostrar-masterizado',
    loadComponent: () => import('./paginas/MasterizadoyEmpaque/mostrar-masterizado/mostrar-masterizado.page').then(m => m.MostrarMasterizadoPage)
  },
  {
    path: 'mostrar-masterizado-detalle/:id',
    loadComponent: () => import('./paginas/MasterizadoyEmpaque/mostrar-masterizado-detalle/mostrar-masterizado-detalle.page').then(m => m.MostrarMasterizadoDetallePage)
  },



  //Módulos Extra
  {
    path: 'meinfo',
    loadComponent: () => import('./modulos/MExtra/meinfo/meinfo.page').then(m => m.MEinfoPage)
  },
  {
    path: 'pantallavacia',
    loadComponent: () => import('./modulos/MExtra/pantallavacia/pantallavacia.page').then(m => m.PantallavaciaPage)
  },
  {
    path: 'errorxd',
    loadComponent: () => import('./modulos/MExtra/errorxd/errorxd.page').then(m => m.ErrorxdPage)
  },

  //Módulo 1
  {
    path: 'm1info',
    loadComponent: () => import('./modulos/M1ControlAcceso/m1info/m1info.page').then(m => m.M1infoPage)
  },
  {
    path: 'loginxd',
    loadComponent: () => import('./modulos/M1ControlAcceso/loginxd/loginxd.page').then(m => m.LoginxdPage)
  },
  {
    path: 'guia',
    loadComponent: () => import('./modulos/M1ControlAcceso/guia/guia.page').then(m => m.GuiaPage)
  },
  {
    path: 'principal',
    loadComponent: () => import('./modulos/M1ControlAcceso/principal/principal.page').then(m => m.PrincipalPage)
  },
  {
    path: 'usuario',
    loadComponent: () => import('./modulos/M1ControlAcceso/usuario/usuario.page').then(m => m.UsuarioPage)
  },
  {
    path: 'usuarios',
    loadComponent: () => import('./modulos/M1ControlAcceso/usuarios/usuarios.page').then(m => m.UsuariosPage)
  },

  //Módulo 2
  {
    path: 'm2info',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2info/m2info.page').then(m => m.M2infoPage)
  },
  {
    path: 'm2-ch-listar-choferes',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-ch-listar-choferes/m2-ch-listar-choferes.page').then(m => m.M2ChListarChoferesPage)
  },
  {
    path: 'm2-ch-listar-detalle-choferes/:id',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-ch-listar-detalle-choferes/m2-ch-listar-detalle-choferes.page').then(m => m.M2ChListarDetalleChoferesPage)
  },
  {
    path: 'm2-ch-registrar-chofer/:id',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-ch-registrar-chofer/m2-ch-registrar-chofer.page').then(m => m.M2ChRegistrarChoferPage)
  },
  {
    path: 'm2-vh-listar-vehiculos',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-vh-listar-vehiculos/m2-vh-listar-vehiculos.page').then(m => m.M2VhListarVehiculosPage)
  },
  {
    path: 'm2-vh-listar-detalle-vehiculos/:id',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-vh-listar-detalle-vehiculos/m2-vh-listar-detalle-vehiculos.page').then(m => m.M2VhListarDetalleVehiculosPage)
  },
  {
    path: 'm2-vh-registrar-vehiculo/:id',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-vh-registrar-vehiculo/m2-vh-registrar-vehiculo.page').then(m => m.M2VhRegistrarVehiculoPage)
  },
  {
    path: 'm2-p-listar-proveedores',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-p-listar-proveedores/m2-p-listar-proveedores.page').then(m => m.M2PListarProveedoresPage)
  },
  {
    path: 'm2-p-listar-detalle-proveedores/:id',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-p-listar-detalle-proveedores/m2-p-listar-detalle-proveedores.page').then(m => m.M2PListarDetalleProveedoresPage)
  },
  {
    path: 'm2-p-registrar-proveedor/:id',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-p-registrar-proveedor/m2-p-registrar-proveedor.page').then(m => m.M2PRegistrarProveedorPage)
  },
  {
    path: 'm2-l-listar-lotes',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-l-listar-lotes/m2-l-listar-lotes.page').then(m => m.M2LListarLotesPage)
  },
  {
    path: 'm2-l-listar-detalle-lotes/:id',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-l-listar-detalle-lotes/m2-l-listar-detalle-lotes.page').then(m => m.M2LListarDetalleLotesPage)
  },
  {
    path: 'm2-l-registrar-lote/:id',
    loadComponent: () => import('./modulos/M2RecepcionMateriaPrima/m2-l-registrar-lote/m2-l-registrar-lote.page').then(m => m.M2LRegistrarLotePage)
  },

  //Módulo 3
  {
    path: 'm3info',
    loadComponent: () => import('./modulos/M3ControlCalidad/m3info/m3info.page').then(m => m.M3infoPage)
  },
  {
    path: 'm3-df-listar-defectos',
    loadComponent: () => import('./modulos/M3ControlCalidad/m3-df-listar-defectos/m3-df-listar-defectos.page').then(m => m.M3DfListarDefectosPage)
  },
  {
    path: 'm3-df-listar-detalle-defectos/:id',
    loadComponent: () => import('./modulos/M3ControlCalidad/m3-df-listar-detalle-defectos/m3-df-listar-detalle-defectos.page').then(m => m.M3DfListarDetalleDefectosPage)
  },
  {
    path: 'm3-df-registrar-defecto/:id',
    loadComponent: () => import('./modulos/M3ControlCalidad/m3-df-registrar-defecto/m3-df-registrar-defecto.page').then(m => m.M3DfRegistrarDefectoPage)
  },
  {
    path: 'm3-cc-listar-controlcalidad',
    loadComponent: () => import('./modulos/M3ControlCalidad/m3-cc-listar-controlcalidad/m3-cc-listar-controlcalidad.page').then(m => m.M3CcListarControlcalidadPage)
  },
  {
    path: 'm3-cc-listar-detalle-controlcalidad/:id',
    loadComponent: () => import('./modulos/M3ControlCalidad/m3-cc-listar-detalle-controlcalidad/m3-cc-listar-detalle-controlcalidad.page').then(m => m.M3CcListarDetalleControlcalidadPage)
  },
  {
    path: 'm3-cc-registrar-controlcalidad/:id',
    loadComponent: () => import('./modulos/M3ControlCalidad/m3-cc-registrar-controlcalidad/m3-cc-registrar-controlcalidad.page').then(m => m.M3CcRegistrarControlcalidadPage)
  },

  //Módulo 4
  {
    path: 'm4info',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4info/m4info.page').then(m => m.M4infoPage)
  },
  {
    path: 'm4-clf-listadogeneral-ingreso-tunel',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-clf-listadogeneral-ingreso-tunel/m4-clf-listadogeneral-ingreso-tunel.page').then(m => m.M4ClfListadogeneralIngresoTunelPage)
  },
  {
    path: 'm4-clf-listadogeneral-ingreso-tunel/:lote_id', //Revisar
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-clf-listadogeneral-ingreso-tunel/m4-clf-listadogeneral-ingreso-tunel.page').then(m => m.M4ClfListadogeneralIngresoTunelPage)
  },
  {
    path: 'm4-clf-listadogeneral-ingreso-tunel-cola',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-clf-listadogeneral-ingreso-tunel-cola/m4-clf-listadogeneral-ingreso-tunel-cola.page').then(m => m.M4ClfListadogeneralIngresoTunelColaPage)
  },
  {
    path: 'm4-clf-listadogeneral-ingreso-tunel-cola:lote_id', //Revisar
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-clf-listadogeneral-ingreso-tunel-cola/m4-clf-listadogeneral-ingreso-tunel-cola.page').then(m => m.M4ClfListadogeneralIngresoTunelColaPage)
  },
  {
    path: 'm4-clf-listadogeneral-ingreso-tunel-entero',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-clf-listadogeneral-ingreso-tunel-entero/m4-clf-listadogeneral-ingreso-tunel-entero.page').then(m => m.M4ClfListadogeneralIngresoTunelEnteroPage)
  },
  {
    path: 'm4-clf-listadogeneral-ingreso-tunel-entero:lote_id', //Revisar
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-clf-listadogeneral-ingreso-tunel-entero/m4-clf-listadogeneral-ingreso-tunel-entero.page').then(m => m.M4ClfListadogeneralIngresoTunelEnteroPage)
  },
  {
    path: 'm4-clf-listar-ingreso-tunel',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-clf-listar-ingreso-tunel/m4-clf-listar-ingreso-tunel.page').then(m => m.M4ClfListarIngresoTunelPage)
  },
  {
    path: 'm4-clf-listar-ingreso-tunel:lote_id', //Revisar
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-clf-listar-ingreso-tunel/m4-clf-listar-ingreso-tunel.page').then(m => m.M4ClfListarIngresoTunelPage)
  },
  {
    path: 'm4-clf-listar-detalle-ingreso-tunel/:id',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-clf-listar-detalle-ingreso-tunel/m4-clf-listar-detalle-ingreso-tunel.page').then(m => m.M4ClfListarDetalleIngresoTunelPage)
  },
  {
    path: 'm4-clf-registrar-ingreso-tunel/:id',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-clf-registrar-ingreso-tunel/m4-clf-registrar-ingreso-tunel.page').then(m => m.M4ClfRegistrarIngresoTunelPage)
  },
  {
    path: 'm4-va-listar-descabezado',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-va-listar-descabezado/m4-va-listar-descabezado.page').then(m => m.M4VAListarDescabezadoPage)
  },
  {
    path: 'm4-va-listar-detalle-descabezado/:id',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-va-listar-detalle-descabezado/m4-va-listar-detalle-descabezado.page').then(m => m.M4VAListarDetalleDescabezadoPage)
  },
  {
    path: 'm4-va-registrar-descabezado/:id',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-va-registrar-descabezado/m4-va-registrar-descabezado.page').then(m => m.M4VARegistrarDescabezadoPage)
  },
  {
    path: 'm4-va-listar-pelado',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-va-listar-pelado/m4-va-listar-pelado.page').then(m => m.M4VAListarPeladoPage)
  },
  {
    path: 'm4-va-listar-detalle-pelado/:id',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-va-listar-detalle-pelado/m4-va-listar-detalle-pelado.page').then(m => m.M4VAListarDetallePeladoPage)
  },
  {
    path: 'm4-va-registrar-pelado/:id',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-va-registrar-pelado/m4-va-registrar-pelado.page').then(m => m.M4VARegistrarPeladoPage)
  },
  {
    path: 'm4-lqd-c-listar-liquidacioncola',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-lqd-c-listar-liquidacioncola/m4-lqd-c-listar-liquidacioncola.page').then(m => m.M4LqdCListarLiquidacioncolaPage)
  },
  {
    path: 'm4-lqd-c-listar-detalle-liquidacioncola/:id',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-lqd-c-listar-detalle-liquidacioncola/m4-lqd-c-listar-detalle-liquidacioncola.page').then(m => m.M4LqdCListarDetalleLiquidacioncolaPage)
  },
  {
    path: 'm4-lqd-c-registrar-liquidacioncola/:id',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-lqd-c-registrar-liquidacioncola/m4-lqd-c-registrar-liquidacioncola.page').then(m => m.M4LqdCRegistrarLiquidacioncolaPage)
  },
  {
    path: 'm4-lqd-e-listar-liquidacionentero',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-lqd-e-listar-liquidacionentero/m4-lqd-e-listar-liquidacionentero.page').then(m => m.M4LqdEListarLiquidacionenteroPage)
  },
  {
    path: 'm4-lqd-e-listar-detalle-liquidacionentero/:id',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-lqd-e-listar-detalle-liquidacionentero/m4-lqd-e-listar-detalle-liquidacionentero.page').then(m => m.M4LqdEListarDetalleLiquidacionenteroPage)
  },
  {
    path: 'm4-lqd-e-registrar-liquidacionentero/:id',
    loadComponent: () => import('./modulos/M4ClasificacionyProcesamiento/m4-lqd-e-registrar-liquidacionentero/m4-lqd-e-registrar-liquidacionentero.page').then(m => m.M4LqdERegistrarLiquidacionenteroPage)
  },

  //Módulo 5
  {
    path: 'm5info',
    loadComponent: () => import('./modulos/M5MasterizadoyEmpaque/m5info/m5info.page').then(m => m.M5infoPage)
  },
  {
    path: 'm5-m-listar-master',
    loadComponent: () => import('./modulos/M5MasterizadoyEmpaque/m5-m-listar-master/m5-m-listar-master.page').then(m => m.M5MListarMasterPage)
  },
  {
    path: 'm5-m-listar-detalle-master/:id',
    loadComponent: () => import('./modulos/M5MasterizadoyEmpaque/m5-m-listar-detalle-master/m5-m-listar-detalle-master.page').then(m => m.M5MListarDetalleMasterPage)
  },
  {
    path: 'm5-m-registrar-master/:id',
    loadComponent: () => import('./modulos/M5MasterizadoyEmpaque/m5-m-registrar-master/m5-m-registrar-master.page').then(m => m.M5MRegistrarMasterPage)
  },

  //Módulo 6
  {
    path: 'm6info',
    loadComponent: () => import('./modulos/M6Gerencia/m6info/m6info.page').then(m => m.M6infoPage)
  },
  {
    path: 'm6-op-listar-ordenes',
    loadComponent: () => import('./modulos/M6Gerencia/m6-op-listar-ordenes/m6-op-listar-ordenes.page').then(m => m.M6OPListarOrdenesPage)
  },
  {
    path: 'm6-op-listar-detalles-ordenes/:id',
    loadComponent: () => import('./modulos/M6Gerencia/m6-op-listar-detalles-ordenes/m6-op-listar-detalles-ordenes.page').then(m => m.M6OPListarDetallesOrdenesPage)
  },
  {
    path: 'm6-op-registrar-orden/:id',
    loadComponent: () => import('./modulos/M6Gerencia/m6-op-registrar-orden/m6-op-registrar-orden.page').then(m => m.M6OPRegistrarOrdenPage)
  },


];
