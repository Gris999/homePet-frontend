import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { ProductoRecomendadoMascota } from '../types'

interface ProductosRecomendadosMascotaProps {
  items: ProductoRecomendadoMascota[]
  isLoading: boolean
}

function formatPrice(value: string | number | null | undefined) {
  const parsed = Number(value)
  if (!Number.isFinite(parsed) || parsed <= 0) return '-'
  return `Bs ${parsed.toFixed(2)}`
}

export function ProductosRecomendadosMascota({
  items,
  isLoading,
}: ProductosRecomendadosMascotaProps) {
  if (isLoading) {
    return (
      <Card className="border-[#FED7AA] bg-white">
        <CardHeader className="bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white">
          <CardTitle>Productos recomendados</CardTitle>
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
      <CardHeader className="bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white">
        <CardTitle className="text-white">Productos recomendados ({items.length})</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {items.length === 0 ? (
          <p className="text-sm text-gray-500">No hay recomendaciones disponibles.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {items.map((item) => (
              <div key={item.producto.id_producto} className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] p-4">
                <h4 className="font-semibold text-[#18181B]">{item.producto.nombre}</h4>
                <p className="mt-1 text-sm text-gray-600">{item.motivo}</p>
                {item.advertencia && <p className="mt-2 text-sm font-semibold text-[#B45309]">{item.advertencia}</p>}
                <p className="mt-3 font-bold text-[#EA580C]">
                  {formatPrice(item.producto.precio_promocional || item.producto.precio_venta)}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#166534]">
                  Stock: {Number(item.producto.stock_disponible ?? 0).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
