import { useEffect } from "react"
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { Button } from "@/components/ui/button"
import type { Mascota } from "../types"
import { useGetMascotaEvolucionQuery } from "../../Perfil_Mascota/store"

interface MascotaDetailsDialogProps {
  open: boolean
  mascota: Mascota | null
  onClose: () => void
}

function DetailCard({
  label,
  value,
}: {
  label: string
  value: string | number | null | undefined
}) {
  return (
    <div className="rounded-2xl border border-[#FFEDD5] bg-[#FFFDFB] p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-[#7C3AED]">
        {label}
      </p>
      <p className="mt-2 text-sm font-medium text-[#18181B]">
        {value === null || value === undefined || value === ""
          ? "No registrado"
          : String(value)}
      </p>
    </div>
  )
}

function getEstadoTexto(estado: boolean) {
  return estado ? "Activo" : "Inactivo"
}

function formatFechaRegistro(fecha: string | null | undefined) {
  if (!fecha) return "No registrado"

  try {
    return new Date(fecha).toLocaleString("es-BO")
  } catch {
    return fecha
  }
}

function formatFechaCorta(fecha: string) {
  try {
    return new Date(fecha).toLocaleDateString("es-BO", {
      day: "2-digit",
      month: "2-digit",
    })
  } catch {
    return fecha
  }
}

function getPesoTexto(peso: number | null | undefined) {
  if (peso === null || peso === undefined) return "No registrado"
  return `${peso} kg`
}

export function MascotaDetailsDialog({
  open,
  mascota,
  onClose,
}: MascotaDetailsDialogProps) {
  const { data: evolucion = [], isLoading: isLoadingEvolucion } =
    useGetMascotaEvolucionQuery(mascota?.id_mascota ?? 0, {
      skip: !open || !mascota,
    })

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, onClose])

  if (!open || !mascota) return null

  const latest = evolucion[0]
  const previous = evolucion[1]
  const diff =
    latest && previous ? Number(latest.peso) - Number(previous.peso) : null
  const chartData = [...evolucion]
    .sort(
      (a, b) =>
        new Date(a.fecha_registro).getTime() -
        new Date(b.fecha_registro).getTime(),
    )
    .map((item) => ({
      fecha: formatFechaCorta(item.fecha_registro),
      fechaCompleta: formatFechaRegistro(item.fecha_registro),
      peso: Number(item.peso),
      condicion: item.condicion_corporal_display,
    }))

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div className="flex min-h-screen items-center justify-center p-4">
        <div
          className="flex h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#FED7AA] bg-white shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#8B5CF6] px-6 py-5 text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-white/85">Ficha de mascota</p>
                <h3 className="mt-1 text-2xl font-bold">{mascota.nombre}</h3>
                <p className="mt-1 text-sm text-white/90">
                  {mascota.especie?.nombre ?? "Sin especie"} ·{" "}
                  {mascota.raza?.nombre ?? "Sin raza"}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-2xl text-white transition hover:bg-white/25"
                aria-label="Cerrar"
              >
                ×
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <DetailCard label="Especie" value={mascota.especie?.nombre} />
              <DetailCard label="Raza" value={mascota.raza?.nombre} />
              <DetailCard label="Propietario" value={mascota.usuario?.nombre} />
              <DetailCard label="Color" value={mascota.color} />
              <DetailCard label="Sexo" value={mascota.sexo} />
              <DetailCard label="Tamaño" value={mascota.tamano} />
              <DetailCard label="Peso" value={getPesoTexto(mascota.peso)} />
              <DetailCard label="Estado" value={getEstadoTexto(mascota.estado)} />
              <DetailCard label="Fecha de nacimiento" value={mascota.fecha_nac} />
            </div>

            <div className="mt-6 grid gap-4">
              <div className="rounded-2xl border border-[#FFEDD5] bg-[#FFFDFB] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#7C3AED]">
                  Alergias
                </p>
                <p className="mt-2 text-sm text-[#18181B]">
                  {mascota.alergias || "No registrado"}
                </p>
              </div>

              <div className="rounded-2xl border border-[#FFEDD5] bg-[#FFFDFB] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#7C3AED]">
                  Notas generales
                </p>
                <p className="mt-2 text-sm text-[#18181B]">
                  {mascota.notas_generales || "No registrado"}
                </p>
              </div>
            </div>

            <section className="mt-6 rounded-2xl border border-[#DBEAFE] bg-white p-4">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
                    Evolución de peso
                  </p>
                  <h4 className="mt-1 text-lg font-semibold text-[#18181B]">
                    Seguimiento clínico
                  </h4>
                </div>
                <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-sm font-medium text-[#1D4ED8]">
                  {evolucion.length} registros
                </span>
              </div>

              {isLoadingEvolucion ? (
                <div className="h-56 animate-pulse rounded-2xl bg-gray-100" />
              ) : evolucion.length === 0 ? (
                <p className="rounded-2xl bg-[#F8FAFC] p-4 text-sm text-gray-600">
                  No hay registros de evolución para esta mascota.
                </p>
              ) : (
                <div className="space-y-4">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl bg-[#EFF6FF] p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
                        Último peso
                      </p>
                      <p className="mt-2 text-2xl font-bold text-[#1D4ED8]">
                        {Number(latest.peso).toFixed(2)} kg
                      </p>
                      <p className="mt-1 text-sm text-gray-700">
                        {latest.condicion_corporal_display}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#F8FAFC] p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                        Variación
                      </p>
                      <p className="mt-2 text-2xl font-bold text-[#18181B]">
                        {diff !== null
                          ? `${diff >= 0 ? "+" : ""}${diff.toFixed(2)} kg`
                          : "Sin comparación"}
                      </p>
                      <p className="mt-1 text-sm text-gray-600">
                        Respecto al registro anterior
                      </p>
                    </div>
                  </div>

                  <div className="h-72 w-full rounded-2xl border border-[#DBEAFE] p-3">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={chartData}
                        margin={{ top: 16, right: 24, bottom: 8, left: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#DBEAFE" />
                        <XAxis dataKey="fecha" stroke="#64748B" tickLine={false} />
                        <YAxis
                          stroke="#64748B"
                          tickLine={false}
                          width={48}
                          domain={["dataMin - 1", "dataMax + 1"]}
                          tickFormatter={(value) => `${Number(value).toFixed(1)}`}
                        />
                        <Tooltip
                          formatter={(value) => [
                            `${Number(value).toFixed(2)} kg`,
                            "Peso",
                          ]}
                          labelFormatter={(_, payload) => {
                            const point = payload?.[0]?.payload
                            return point
                              ? `${point.fechaCompleta} - ${point.condicion}`
                              : "Registro"
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="peso"
                          stroke="#2563EB"
                          strokeWidth={3}
                          dot={{ r: 5, strokeWidth: 2, fill: "#FFFFFF" }}
                          activeDot={{ r: 7 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    {evolucion.slice(0, 4).map((item) => (
                      <div
                        key={item.id_registro}
                        className="rounded-2xl border border-[#DBEAFE] bg-[#F8FAFC] p-4"
                      >
                        <p className="font-semibold text-[#18181B]">
                          {Number(item.peso).toFixed(2)} kg
                        </p>
                        <p className="text-sm text-gray-600">
                          {item.condicion_corporal_display} -{" "}
                          {formatFechaRegistro(item.fecha_registro)}
                        </p>
                        {item.nota && (
                          <p className="mt-1 text-sm text-gray-600">{item.nota}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <details className="mt-6 rounded-2xl border border-[#FED7AA] bg-white p-4">
              <summary className="cursor-pointer text-sm font-semibold text-[#7C3AED]">
                Ver información técnica
              </summary>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <DetailCard label="Foto" value={mascota.foto} />
                <DetailCard
                  label="Fecha de registro"
                  value={formatFechaRegistro(mascota.fecha_registro)}
                />
              </div>
            </details>
          </div>

          <div className="border-t border-[#FFEDD5] bg-white px-6 py-4">
            <div className="flex justify-end">
              <Button
                onClick={onClose}
                className="rounded-xl bg-[#F97316] text-white hover:bg-[#EA580C]"
              >
                Cerrar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
