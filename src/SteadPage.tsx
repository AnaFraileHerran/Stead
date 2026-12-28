import { ComponentShowcase } from './ComponentShowcase.tsx'

// Página de inicio: lo que ya es de Stead DS.
export function SteadPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 text-gray-900 sm:px-6">
      <h1 className="text-4xl font-bold">Stead DS</h1>
      <p className="mt-4 max-w-2xl text-gray-600">
        El design system de Stead, la app de salud y bienestar. Los colores son
        provisionales hasta que tenga sus propios tokens.
      </p>

      <ComponentShowcase />
    </main>
  )
}
