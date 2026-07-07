import { useState } from 'react'
import { Badge } from '#/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { RecordatorioMascota, RecordatorioMascotaPayload } from '../types'

interface RecordatoriosMascotaProps {
  items: RecordatorioMascota[]
  isLoading: boolean
  onComplete: (id: number) => void
  onCancel: (id: number) => void
  onCreate: (payload: RecordatorioMascotaPayload) => Promise<unknown>
  onUpdate: (id: number, payload: RecordatorioMascotaPayload) => Promise<unknown>
  isUpdating: boolean
}

const emptyForm: RecordatorioMascotaPayload = {
  tipo: 'CONTROL',
  titulo: '',
  descripcion: '',
  fecha_programada: new Date().toISOString().slice(0, 10),
  hora_programada: null,
  notificar: true,
  dias_anticipacion: 1,
}

function formatFecha(value: string) {
  try {
    return new Date(value).toLocaleDateString('es-BO')
  } catch {
    return value
  }
}

function getEstadoClass(estado: RecordatorioMascota['estado']) {
  if (estado === 'COMPLETADO') return 'bg-[#DCFCE7] text-[#166534] border-transparent'
  if (estado === 'VENCIDO') return 'bg-[#FEE2E2] text-[#B91C1C] border-transparent'
  if (estado === 'CANCELADO') return 'bg-[#E5E7EB] text-[#374151] border-transparent'
  return 'bg-[#FEF3C7] text-[#92400E] border-transparent'
}

export function RecordatoriosMascota({
  items,
  isLoading,
  onComplete,
  onCancel,
  onCreate,
  onUpdate,
  isUpdating,
}: RecordatoriosMascotaProps) {
  const [form, setForm] = useState<RecordatorioMascotaPayload>(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formError, setFormError] = useState('')

  const submit = async () => {
    if (!form.titulo.trim() || !form.fecha_programada) {
      setFormError('Titulo y fecha son obligatorios.')
      return
    }
    setFormError('')
    try {
      if (editingId) {
        await onUpdate(editingId, form)
      } else {
        await onCreate(form)
      }
      setEditingId(null)
      setForm(emptyForm)
    } catch {
      setFormError('No se pudo guardar el recordatorio.')
    }
  }

  const edit = (item: RecordatorioMascota) => {
    setEditingId(item.id_recordatorio)
    setForm({
      tipo: item.tipo,
      titulo: item.titulo,
      descripcion: item.descripcion ?? '',
      fecha_programada: item.fecha_programada,
      hora_programada: item.hora_programada,
      notificar: item.notificar,
      dias_anticipacion: item.dias_anticipacion,
    })
  }

  if (isLoading) {
    return (
      <Card className="border-[#FED7AA] bg-white">
        <CardHeader className="bg-gradient-to-r from-[#0EA5E9] to-[#2563EB] text-white">
          <CardTitle>Recordatorios</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 p-6">
          <div className="h-16 animate-pulse rounded-2xl bg-gray-100" />
          <div className="h-16 animate-pulse rounded-2xl bg-gray-100" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-[#FED7AA] bg-white">
      <CardHeader className="bg-gradient-to-r from-[#0EA5E9] to-[#2563EB] text-white">
        <CardTitle className="text-white">Recordatorios ({items.length})</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="mb-5 grid gap-3 rounded-2xl border border-[#DBEAFE] bg-[#F8FAFC] p-4 md:grid-cols-2">
          <input
            className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm"
            placeholder="Titulo"
            value={form.titulo}
            onChange={(event) => setForm({ ...form, titulo: event.target.value })}
          />
          <select
            className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm"
            value={form.tipo}
            onChange={(event) => setForm({ ...form, tipo: event.target.value })}
          >
            <option value="VACUNA">Vacuna</option>
            <option value="DESPARASITACION">Desparasitacion</option>
            <option value="MEDICAMENTO">Medicamento</option>
            <option value="CONTROL">Control</option>
            <option value="BANIO">Banio</option>
            <option value="PELUQUERIA">Peluqueria</option>
            <option value="OTRO">Otro</option>
          </select>
          <input
            className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm"
            type="date"
            value={form.fecha_programada}
            onChange={(event) => setForm({ ...form, fecha_programada: event.target.value })}
          />
          <input
            className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm"
            type="time"
            value={form.hora_programada?.slice(0, 5) ?? ''}
            onChange={(event) => setForm({ ...form, hora_programada: event.target.value || null })}
          />
          <textarea
            className="min-h-20 rounded-md border border-gray-300 bg-white p-3 text-sm md:col-span-2"
            placeholder="Descripcion opcional"
            value={form.descripcion ?? ''}
            onChange={(event) => setForm({ ...form, descripcion: event.target.value })}
          />
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.notificar}
              onChange={(event) => setForm({ ...form, notificar: event.target.checked })}
            />
            Notificar
          </label>
          <input
            className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm"
            type="number"
            min={0}
            disabled={!form.notificar}
            value={form.dias_anticipacion}
            onChange={(event) => setForm({ ...form, dias_anticipacion: Number(event.target.value) })}
          />
          {formError && <p className="text-sm text-red-600 md:col-span-2">{formError}</p>}
          <div className="flex gap-2 md:col-span-2">
            <Button onClick={submit} disabled={isUpdating}>
              {editingId ? 'Guardar cambios' : 'Crear recordatorio'}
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
          <p className="text-sm text-gray-500">No hay recordatorios registrados.</p>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id_recordatorio} className="rounded-2xl border border-[#DBEAFE] bg-[#F8FAFC] p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold text-[#18181B]">{item.titulo}</h4>
                  <Badge className={getEstadoClass(item.estado)}>{item.estado_display}</Badge>
                  <Badge variant="outline">{item.tipo_display}</Badge>
                </div>
                <div className="mt-3 space-y-1 text-sm text-gray-600">
                  <p>Fecha: {formatFecha(item.fecha_programada)}{item.hora_programada ? ` - ${item.hora_programada.slice(0, 5)}` : ''}</p>
                  {item.descripcion && <p>{item.descripcion}</p>}
                  <p>{item.notificar ? `Aviso ${item.dias_anticipacion} dia(s) antes` : 'Sin notificacion'}</p>
                </div>
                {item.estado === 'PENDIENTE' && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => edit(item)} disabled={isUpdating}>
                      Editar
                    </Button>
                    <Button size="sm" onClick={() => onComplete(item.id_recordatorio)} disabled={isUpdating}>
                      Completar
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => onCancel(item.id_recordatorio)} disabled={isUpdating}>
                      Cancelar
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
