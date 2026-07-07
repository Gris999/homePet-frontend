import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

const API_URL =
  import.meta.env.VITE_API_URL ||
  'https://pethome-backend-ujju.onrender.com/api'

interface PublicPetCard {
  mascota: {
    nombre: string
    especie: string | null
    raza: string | null
    sexo: string | null
    fecha_nac: string | null
    color: string | null
    peso: string | null
    tamano: string | null
  }
  veterinaria: {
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
  proximos_cuidados: Array<{
    id_plan_sanitario: number
    tipo_evento_display: string
    descripcion: string
    fecha_programada: string
    estado_plan: string
  }>
  estado: string
}

export const Route = createFileRoute('/_public/carnet-mascota')({
  component: PublicPetCardPage,
})

function formatDate(value?: string | null) {
  if (!value) return 'No registrada'
  try {
    return new Date(value).toLocaleDateString('es-BO')
  } catch {
    return value
  }
}

function PublicPetCardPage() {
  const [data, setData] = useState<PublicPetCard | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get('token')
    if (!token) {
      setError('Carnet no disponible.')
      setIsLoading(false)
      return
    }

    fetch(`${API_URL}/gestion/clientes/carnet-publico/${encodeURIComponent(token)}/`)
      .then(async (response) => {
        if (!response.ok) throw new Error('No se pudo validar el carnet.')
        return response.json() as Promise<PublicPetCard>
      })
      .then(setData)
      .catch(() => setError('Carnet no disponible o invalido.'))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-4 py-8">
      <section className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#D1FAE5] bg-white shadow-sm">
        <div className="bg-gradient-to-r from-[#059669] to-[#10B981] p-6 text-white">
          <p className="text-sm font-medium text-white/85">Carnet digital verificable</p>
          <h1 className="mt-2 text-3xl font-bold">PetHome</h1>
        </div>

        <div className="p-6">
          {isLoading ? (
            <p className="text-sm text-gray-600">Validando carnet...</p>
          ) : error ? (
            <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          ) : data ? (
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#ECFDF5] p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold text-[#064E3B]">{data.mascota.nombre}</h2>
                    <p className="mt-1 text-sm text-[#047857]">
                      {data.mascota.especie ?? 'Especie no registrada'} -{' '}
                      {data.mascota.raza ?? 'Raza no registrada'}
                    </p>
                    <p className="mt-2 text-sm text-[#064E3B]">
                      Veterinaria: {data.veterinaria.nombre}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-[#059669]">
                    {data.estado}
                  </span>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                <Info label="Sexo" value={data.mascota.sexo} />
                <Info label="Color" value={data.mascota.color} />
                <Info label="Peso" value={data.mascota.peso ? `${data.mascota.peso} kg` : null} />
                <Info label="Tamano" value={data.mascota.tamano} />
                <Info label="Nacimiento" value={formatDate(data.mascota.fecha_nac)} />
              </div>

              <Panel title="Vacunas aplicadas">
                {data.vacunas_aplicadas.length === 0 ? (
                  <p className="text-sm text-gray-600">No hay vacunas registradas.</p>
                ) : (
                  data.vacunas_aplicadas.map((vaccine) => (
                    <div key={vaccine.id_vacuna_aplicada} className="rounded-xl border border-[#D1FAE5] p-3">
                      <p className="font-semibold text-[#18181B]">{vaccine.nombre_vacuna}</p>
                      <p className="text-sm text-gray-600">
                        Aplicada: {formatDate(vaccine.fecha_aplicada)}
                        {vaccine.fecha_proxima ? ` - Proxima: ${formatDate(vaccine.fecha_proxima)}` : ''}
                      </p>
                    </div>
                  ))
                )}
              </Panel>

              <Panel title="Proximos cuidados">
                {data.proximos_cuidados.length === 0 ? (
                  <p className="text-sm text-gray-600">No hay cuidados pendientes.</p>
                ) : (
                  data.proximos_cuidados.map((item) => (
                    <div key={item.id_plan_sanitario} className="rounded-xl border border-[#DBEAFE] p-3">
                      <p className="font-semibold text-[#18181B]">{item.descripcion}</p>
                      <p className="text-sm text-gray-600">
                        {item.tipo_evento_display} - {formatDate(item.fecha_programada)}
                      </p>
                    </div>
                  ))
                )}
              </Panel>

              <p className="text-xs text-gray-500">
                Esta version publica no muestra datos privados del dueno ni observaciones clinicas.
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  )
}

function Info({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="rounded-xl border border-[#D1FAE5] bg-white p-3">
      <p className="text-xs font-semibold uppercase text-gray-500">{label}</p>
      <p className="mt-1 text-sm text-gray-800">{value || 'No registrado'}</p>
    </div>
  )
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3 rounded-2xl border border-[#E5E7EB] p-4">
      <h3 className="text-lg font-semibold text-[#18181B]">{title}</h3>
      {children}
    </section>
  )
}
