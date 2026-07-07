import { api } from "@/store/api/api"
import type {
  HistorialClinicoResponse,
  VacunasResponse,
  Mascota,
  PlanSanitarioPreventivoItem,
  CarnetDigitalMascota,
  RecomendacionesMascotaResponse,
  RecordatorioMascota,
  RecordatorioMascotaPayload,
  RegistroEvolucionMascota,
  RegistroEvolucionPayload,
} from "../types"

export const perfilMascotaApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getMascotaPerfil: builder.query<Mascota, number>({
      query: (idMascota) => `/gestion/clientes/mascotas/${idMascota}/perfil/`,
      providesTags: ["Pets"],
    }),

    getMascotaHistorialClinico: builder.query<
      HistorialClinicoResponse,
      number
    >({
      query: (idMascota) =>
        `/gestion/clientes/mascotas/${idMascota}/historial-clinico/`,
      providesTags: ["Pets"],
    }),

    getMascotaVacunas: builder.query<VacunasResponse, number>({
      query: (idMascota) => `/gestion/clientes/mascotas/${idMascota}/vacunas/`,
      providesTags: ["Pets"],
    }),
    getMascotaPlanSanitario: builder.query<PlanSanitarioPreventivoItem[], number>({
      query: (idMascota) => `/gestion/clinica/mascotas/${idMascota}/plan-sanitario/`,
      providesTags: ["Pets"],
      transformResponse: (
        response:
          | PlanSanitarioPreventivoItem[]
          | { results: PlanSanitarioPreventivoItem[] }
      ) => {
        if (Array.isArray(response)) return response
        if ("results" in response && Array.isArray(response.results)) {
          return response.results
        }
        return []
      },
    }),
    getMascotaRecordatorios: builder.query<RecordatorioMascota[], number>({
      query: (idMascota) => `/gestion/clientes/mascotas/${idMascota}/recordatorios/`,
      providesTags: ["Pets"],
      transformResponse: (
        response: RecordatorioMascota[] | { results: RecordatorioMascota[] }
      ) => {
        if (Array.isArray(response)) return response
        if ("results" in response && Array.isArray(response.results)) return response.results
        return []
      },
    }),
    crearRecordatorioMascota: builder.mutation<
      RecordatorioMascota,
      { idMascota: number; payload: RecordatorioMascotaPayload }
    >({
      query: ({ idMascota, payload }) => ({
        url: `/gestion/clientes/mascotas/${idMascota}/recordatorios/`,
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Pets"],
    }),
    actualizarRecordatorioMascota: builder.mutation<
      RecordatorioMascota,
      { idRecordatorio: number; payload: RecordatorioMascotaPayload }
    >({
      query: ({ idRecordatorio, payload }) => ({
        url: `/gestion/clientes/recordatorios/${idRecordatorio}/`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: ["Pets"],
    }),
    completarRecordatorioMascota: builder.mutation<RecordatorioMascota, number>({
      query: (idRecordatorio) => ({
        url: `/gestion/clientes/recordatorios/${idRecordatorio}/completar/`,
        method: "POST",
      }),
      invalidatesTags: ["Pets"],
    }),
    cancelarRecordatorioMascota: builder.mutation<RecordatorioMascota, number>({
      query: (idRecordatorio) => ({
        url: `/gestion/clientes/recordatorios/${idRecordatorio}/cancelar/`,
        method: "POST",
      }),
      invalidatesTags: ["Pets"],
    }),
    getMascotaCarnetDigital: builder.query<CarnetDigitalMascota, number>({
      query: (idMascota) => `/gestion/clientes/mascotas/${idMascota}/carnet-digital/`,
      providesTags: ["Pets"],
    }),
    getMascotaEvolucion: builder.query<RegistroEvolucionMascota[], number>({
      query: (idMascota) => `/gestion/clientes/mascotas/${idMascota}/evolucion/`,
      providesTags: ["Pets"],
      transformResponse: (
        response: RegistroEvolucionMascota[] | { results: RegistroEvolucionMascota[] }
      ) => {
        if (Array.isArray(response)) return response
        if ("results" in response && Array.isArray(response.results)) return response.results
        return []
      },
    }),
    crearEvolucionMascota: builder.mutation<
      RegistroEvolucionMascota,
      { idMascota: number; payload: RegistroEvolucionPayload }
    >({
      query: ({ idMascota, payload }) => ({
        url: `/gestion/clientes/mascotas/${idMascota}/evolucion/`,
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Pets"],
    }),
    actualizarEvolucionMascota: builder.mutation<
      RegistroEvolucionMascota,
      { idRegistro: number; payload: RegistroEvolucionPayload }
    >({
      query: ({ idRegistro, payload }) => ({
        url: `/gestion/clientes/evolucion/${idRegistro}/`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: ["Pets"],
    }),
    eliminarEvolucionMascota: builder.mutation<void, number>({
      query: (idRegistro) => ({
        url: `/gestion/clientes/evolucion/${idRegistro}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["Pets"],
    }),
    getMascotaRecomendaciones: builder.query<RecomendacionesMascotaResponse, number>({
      query: (idMascota) => `/gestion/inventario/recomendaciones/?mascota_id=${idMascota}`,
      providesTags: ["Pets"],
    }),
  }),
  overrideExisting: false,
})

export const {
  useGetMascotaPerfilQuery,
  useGetMascotaHistorialClinicoQuery,
  useGetMascotaVacunasQuery,
  useGetMascotaPlanSanitarioQuery,
  useGetMascotaRecordatoriosQuery,
  useCrearRecordatorioMascotaMutation,
  useActualizarRecordatorioMascotaMutation,
  useCompletarRecordatorioMascotaMutation,
  useCancelarRecordatorioMascotaMutation,
  useGetMascotaCarnetDigitalQuery,
  useGetMascotaEvolucionQuery,
  useCrearEvolucionMascotaMutation,
  useActualizarEvolucionMascotaMutation,
  useEliminarEvolucionMascotaMutation,
  useGetMascotaRecomendacionesQuery,
} = perfilMascotaApi
