import { useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { RegistroEvolucionMascota, RegistroEvolucionPayload } from '../types'

interface EvolucionMascotaProps {
  items: RegistroEvolucionMascota[]
  isLoading: boolean
  isUpdating: boolean
  onCreate: (payload: RegistroEvolucionPayload) => Promise<unknown>
  onUpdate: (id: number, payload: RegistroEvolucionPayload) => Promise<unknown>
  onDelete: (id: number) => Promise<unknown>
}

const emptyForm: RegistroEvolucionPayload = {
  peso: '',
  condicion_corporal: 'NO_EVALUADO',
  nota: '',
  fecha_registro: new Date().toISOString().slice(0, 10),
}

function formatFecha(value: string) {
  try {
    return new Date(value).toLocaleDateString('es-BO')
  } catch {
    return value
  }
}

function formatFechaCorta(value: string) {
  try {
    return new Date(value).toLocaleDateString('es-BO', {
      day: '2-digit',
      month: '2-digit',
    })
  } catch {
    return value
  }
}

export function EvolucionMascota({
  items,
  isLoading,
  isUpdating,
  onCreate,
  onUpdate,
  onDelete,
}: EvolucionMascotaProps) {
  const [form, setForm] = useState<RegistroEvolucionPayload>(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formError, setFormError] = useState('')
  const latest = items[0]
  const previous = items[1]
  const diff = latest && previous ? Number(latest.peso) - Number(previous.peso) : null
  const chartData = [...items]
    .sort(
      (a, b) =>
        new Date(a.fecha_registro).getTime() -
        new Date(b.fecha_registro).getTime(),
    )
    .map((item) => ({
      fecha: formatFechaCorta(item.fecha_registro),
      fechaCompleta: formatFecha(item.fecha_registro),
      peso: Number(item.peso),
      condicion: item.condicion_corporal_display,
    }))

  const submit = async () => {
    if (!form.peso || Number(form.peso) <= 0 || !form.fecha_registro) {
      setFormError('Peso y fecha validos son obligatorios.')
      return
    }
    setFormError('')
    try {
      if (editingId) await onUpdate(editingId, form)
      else await onCreate(form)
      setEditingId(null)
      setForm(emptyForm)
    } catch {
      setFormError('No se pudo guardar el registro.')
    }
  }

  const edit = (item: RegistroEvolucionMascota) => {
    setEditingId(item.id_registro)
    setForm({
      peso: item.peso,
      condicion_corporal: item.condicion_corporal,
      nota: item.nota ?? '',
      fecha_registro: item.fecha_registro,
    })
  }

  if (isLoading) {
    return (
      <Card className="border-[#FED7AA] bg-white">
        <CardHeader className="bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white">
          <CardTitle>Peso y evolucion</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 p-6">
          <div className="h-16 animate-pulse rounded-2xl bg-gray-100" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-[#FED7AA] bg-white">
      <CardHeader className="bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white">
        <CardTitle className="text-white">Peso y evolucion ({items.length})</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="mb-5 grid gap-3 rounded-2xl border border-[#DBEAFE] bg-[#F8FAFC] p-4 md:grid-cols-2">
          <input
            className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Peso en kg"
            value={form.peso}
            onChange={(event) => setForm({ ...form, peso: event.target.value })}
          />
          <select
            className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm"
            value={form.condicion_corporal}
            onChange={(event) =>
              setForm({
                ...form,
                condicion_corporal: event.target.value as RegistroEvolucionPayload['condicion_corporal'],
              })
            }
          >
            <option value="BAJO">Bajo peso</option>
            <option value="NORMAL">Normal</option>
            <option value="SOBREPESO">Sobrepeso</option>
            <option value="OBESIDAD">Obesidad</option>
            <option value="NO_EVALUADO">No evaluado</option>
          </select>
          <input
            className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm"
            type="date"
            value={form.fecha_registro}
            onChange={(event) => setForm({ ...form, fecha_registro: event.target.value })}
          />
          <input
            className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm"
            placeholder="Nota opcional"
            value={form.nota ?? ''}
            onChange={(event) => setForm({ ...form, nota: event.target.value })}
          />
          {formError && <p className="text-sm text-red-600 md:col-span-2">{formError}</p>}
          <div className="flex gap-2 md:col-span-2">
            <Button onClick={submit} disabled={isUpdating}>
              {editingId ? 'Guardar cambios' : 'Registrar peso'}
            </Button>
            {editingId && (
              <Button
                variant="outline"
                onClick={() => {
                  setEditingId(null)
                  setForm(emptyForm)
                }}
              >
                Cancelar edicion
              </Button>
            )}
          </div>
        </div>
        {items.length === 0 ? (
          <p className="text-sm text-gray-500">No hay registros de evolucion.</p>
        ) : (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#EFF6FF] p-4">
              <p className="text-2xl font-bold text-[#1D4ED8]">{Number(latest.peso).toFixed(2)} kg</p>
              <p className="text-sm text-gray-700">
                {latest.condicion_corporal_display}
                {diff !== null ? ` - ${diff >= 0 ? '+' : ''}${diff.toFixed(2)} kg` : ' - sin comparacion'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#DBEAFE] bg-white p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-[#18181B]">Grafica de peso</p>
                  <p className="text-sm text-gray-600">Tendencia por fecha y condicion corporal</p>
                </div>
                <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-sm font-medium text-[#1D4ED8]">
                  {items.length} registros
                </span>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 16, right: 24, bottom: 8, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#DBEAFE" />
                    <XAxis dataKey="fecha" stroke="#64748B" tickLine={false} />
                    <YAxis
                      stroke="#64748B"
                      tickLine={false}
                      width={48}
                      domain={['dataMin - 1', 'dataMax + 1']}
                      tickFormatter={(value) => `${Number(value).toFixed(1)}`}
                    />
                    <Tooltip
                      formatter={(value) => [`${Number(value).toFixed(2)} kg`, 'Peso']}
                      labelFormatter={(_, payload) => {
                        const point = payload?.[0]?.payload
                        return point
                          ? `${point.fechaCompleta} - ${point.condicion}`
                          : 'Registro'
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="peso"
                      stroke="#2563EB"
                      strokeWidth={3}
                      dot={{ r: 5, strokeWidth: 2, fill: '#FFFFFF' }}
                      activeDot={{ r: 7 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            {items.map((item) => (
              <div key={item.id_registro} className="rounded-2xl border border-[#DBEAFE] p-4">
                <p className="font-semibold text-[#18181B]">{Number(item.peso).toFixed(2)} kg</p>
                <p className="text-sm text-gray-600">{item.condicion_corporal_display} - {formatFecha(item.fecha_registro)}</p>
                {item.nota && <p className="mt-1 text-sm text-gray-600">{item.nota}</p>}
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => edit(item)} disabled={isUpdating}>
                    Editar
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={isUpdating}
                    onClick={() => {
                      if (window.confirm('¿Eliminar este registro de evolucion?')) {
                        void onDelete(item.id_registro)
                      }
                    }}
                  >
                    Eliminar
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
