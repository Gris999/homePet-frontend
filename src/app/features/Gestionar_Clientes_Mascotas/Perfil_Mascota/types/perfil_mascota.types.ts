export interface HistorialClinico {
  id_historial: number
  mascota_id: number
  fecha_registro: string
  diagnostico: string | null
  notas: string | null
  estado: boolean
}

export interface Tratamiento {
  id_tratamiento: number
  historial_clinico_id: number
  nombre: string
  descripcion: string | null
  fecha_inicio: string
  fecha_fin: string | null
  estado: boolean
}

export interface VacunaAplicada {
  id_vacuna_aplicada: number
  historial_clinico_id: number
  nombre_vacuna: string
  fecha_aplicacion: string
  proxima_dosis: string | null
  veterinario: string | null
  estado: boolean
}

export interface HistorialClinicoResponse {
  historial_clinico: HistorialClinico
  tratamientos: Tratamiento[]
}

export interface VacunasResponse {
  vacunas_aplicadas: VacunaAplicada[]
}

export interface PlanSanitarioPreventivoItem {
  id_plan_sanitario: number
  mascota: number
  mascota_nombre: string
  tipo_evento: string
  tipo_evento_display: string
  descripcion: string
  fecha_programada: string
  estado_plan: 'PENDIENTE' | 'REALIZADO' | 'VENCIDO' | 'CANCELADO'
  estado_plan_display: string
  observaciones: string | null
  usuario_registro_nombre: string
  estado: boolean
}

export interface RecordatorioMascota {
  id_recordatorio: number
  mascota: number
  mascota_nombre: string
  tipo: string
  tipo_display: string
  titulo: string
  descripcion: string | null
  fecha_programada: string
  hora_programada: string | null
  estado: 'PENDIENTE' | 'COMPLETADO' | 'CANCELADO' | 'VENCIDO'
  estado_display: string
  notificar: boolean
  dias_anticipacion: number
}

export interface RecordatorioMascotaPayload {
  tipo: string
  titulo: string
  descripcion?: string | null
  fecha_programada: string
  hora_programada?: string | null
  notificar: boolean
  dias_anticipacion: number
}

export interface RegistroEvolucionMascota {
  id_registro: number
  mascota: number
  mascota_nombre: string
  peso: string
  condicion_corporal: 'BAJO' | 'NORMAL' | 'SOBREPESO' | 'OBESIDAD' | 'NO_EVALUADO'
  condicion_corporal_display: string
  nota: string | null
  fecha_registro: string
}

export interface RegistroEvolucionPayload {
  peso: string
  condicion_corporal: RegistroEvolucionMascota['condicion_corporal']
  nota?: string | null
  fecha_registro: string
}

export interface CarnetDigitalMascota {
  mascota: {
    id_mascota: number
    nombre: string
    especie: string | null
    raza: string | null
    sexo: string | null
    fecha_nac: string | null
    color: string | null
    peso: string | null
    tamano: string | null
    alergias: string | null
    notas_generales: string | null
  }
  duenio: {
    id_usuario: number
    correo: string
    nombre: string
    telefono: string | null
  }
  veterinaria: {
    id_veterinaria: number
    nombre: string
    slug: string
  }
  vacunas_aplicadas: Array<{
    id_vacuna_aplicada: number
    nombre_vacuna: string
    dosis: string | null
    fecha_aplicada: string
    fecha_proxima: string | null
    estado_vacuna: string
  }>
  historial_resumen: {
    tiene_historial: boolean
    total_consultas: number
    ultima_consulta: string | null
    observaciones_generales: string | null
  }
  plan_sanitario_pendiente: Array<{
    id_plan_sanitario: number
    tipo_evento: string
    tipo_evento_display: string
    descripcion: string
    fecha_programada: string
    estado_plan: string
  }>
  qr_payload: string
  qr_url?: string
  qr_token?: string
}

export interface ProductoRecomendadoMascota {
  producto: {
    id_producto: number
    nombre: string
    descripcion: string | null
    precio_venta: string | number | null
    precio_promocional?: string | number | null
    tiene_promocion?: boolean
    categoria_nombre?: string
    tipo_mascota?: string | null
    stock_disponible?: string | number
    tiene_stock?: boolean
  }
  motivo: string
  advertencia: string | null
}

export interface RecomendacionesMascotaResponse {
  mascota: unknown
  recomendaciones: ProductoRecomendadoMascota[]
}
