import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { CarnetDigitalMascota as CarnetDigitalMascotaType } from '../types'

interface CarnetDigitalMascotaProps {
  carnet: CarnetDigitalMascotaType | undefined
  isLoading: boolean
}

function formatFecha(value?: string | null) {
  if (!value) return 'No registrada'
  try {
    return new Date(value).toLocaleDateString('es-BO')
  } catch {
    return value
  }
}

export function CarnetDigitalMascota({ carnet, isLoading }: CarnetDigitalMascotaProps) {
  if (isLoading) {
    return (
      <Card className="border-[#FED7AA] bg-white">
        <CardHeader className="bg-gradient-to-r from-[#059669] to-[#10B981] text-white">
          <CardTitle>Carnet digital</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 p-6">
          <div className="h-24 animate-pulse rounded-2xl bg-gray-100" />
        </CardContent>
      </Card>
    )
  }

  if (!carnet) {
    return (
      <Card className="border-[#FED7AA] bg-white">
        <CardHeader className="bg-gradient-to-r from-[#059669] to-[#10B981] text-white">
          <CardTitle>Carnet digital</CardTitle>
        </CardHeader>
        <CardContent className="p-6 text-sm text-gray-500">
          No se pudo cargar el carnet digital.
        </CardContent>
      </Card>
    )
  }

  const qrTarget = carnet.qr_url || carnet.qr_payload

  return (
    <Card className="border-[#FED7AA] bg-white">
      <CardHeader className="bg-gradient-to-r from-[#059669] to-[#10B981] text-white">
        <CardTitle className="text-white">Carnet digital</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 p-6">
        <div className="rounded-2xl bg-[#ECFDF5] p-4">
          <h3 className="text-xl font-bold text-[#064E3B]">{carnet.mascota.nombre}</h3>
          <p className="text-sm text-[#047857]">
            {carnet.mascota.especie ?? 'Especie no registrada'} -{' '}
            {carnet.mascota.raza ?? 'Raza no registrada'}
          </p>
          <p className="mt-2 text-sm text-[#064E3B]">Dueno: {carnet.duenio.nombre}</p>
          <p className="text-sm text-[#064E3B]">Veterinaria: {carnet.veterinaria.nombre}</p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-[#D1FAE5] p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">Alergias</p>
            <p className="text-sm text-gray-800">{carnet.mascota.alergias || 'Sin registro'}</p>
          </div>
          <div className="rounded-xl border border-[#D1FAE5] p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">Consultas</p>
            <p className="text-sm text-gray-800">{carnet.historial_resumen.total_consultas}</p>
          </div>
          <div className="rounded-xl border border-[#D1FAE5] p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">Ultima consulta</p>
            <p className="text-sm text-gray-800">
              {formatFecha(carnet.historial_resumen.ultima_consulta)}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#D1FAE5] p-3">
          <p className="text-xs font-semibold uppercase text-gray-500">Codigo QR del carnet</p>
          <p className="mt-1 text-sm text-gray-600">
            Escanea para abrir el carnet en PetHome.
          </p>
          <div className="mt-2">
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(qrTarget)}`}
              alt={`QR del carnet de ${carnet.mascota.nombre}`}
              className="h-40 w-40 border border-[#D1FAE5] bg-white p-2"
            />
          </div>
          {carnet.qr_url && (
            <a
              href={carnet.qr_url}
              className="mt-2 inline-flex text-sm font-medium text-[#047857] hover:underline"
            >
              Abrir carnet
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
