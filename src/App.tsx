import {
  IconCalendar,
  IconChartLine,
  IconDental,
  IconEye,
  IconMicrophone,
  IconPill,
  IconStethoscope,
  IconTarget,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'
import { ComponentShowcase } from './ComponentShowcase.tsx'

// Todos los valores de la parte «Tailwind» son los que trae Tailwind por defecto.
// No son decisiones del design system Stead DS.

const colors = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
  'mauve',
  'olive',
  'mist',
  'taupe',
]

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

// Cada paso multiplica la unidad base de Tailwind: 0.25rem (4 px).
const spacing = [
  0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24,
  28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96,
]

const radii = [
  { name: 'rounded-none', value: '0', label: '0 px' },
  { name: 'rounded-xs', value: 'var(--radius-xs)', label: '2 px' },
  { name: 'rounded-sm', value: 'var(--radius-sm)', label: '4 px' },
  { name: 'rounded-md', value: 'var(--radius-md)', label: '6 px' },
  { name: 'rounded-lg', value: 'var(--radius-lg)', label: '8 px' },
  { name: 'rounded-xl', value: 'var(--radius-xl)', label: '12 px' },
  { name: 'rounded-2xl', value: 'var(--radius-2xl)', label: '16 px' },
  { name: 'rounded-3xl', value: 'var(--radius-3xl)', label: '24 px' },
  { name: 'rounded-4xl', value: 'var(--radius-4xl)', label: '32 px' },
  { name: 'rounded-full', value: '9999px', label: 'Completo' },
]

const textSizes = [
  { name: 'xs', px: 12 },
  { name: 'sm', px: 14 },
  { name: 'base', px: 16 },
  { name: 'lg', px: 18 },
  { name: 'xl', px: 20 },
  { name: '2xl', px: 24 },
  { name: '3xl', px: 30 },
  { name: '4xl', px: 36 },
  { name: '5xl', px: 48 },
  { name: '6xl', px: 60 },
  { name: '7xl', px: 72 },
  { name: '8xl', px: 96 },
  { name: '9xl', px: 128 },
]

const icons = [
  { name: 'IconPill', Icon: IconPill },
  { name: 'IconStethoscope', Icon: IconStethoscope },
  { name: 'IconDental', Icon: IconDental },
  { name: 'IconEye', Icon: IconEye },
  { name: 'IconCalendar', Icon: IconCalendar },
  { name: 'IconMicrophone', Icon: IconMicrophone },
  { name: 'IconTarget', Icon: IconTarget },
  { name: 'IconChartLine', Icon: IconChartLine },
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16">
      <h3 className="mb-6 text-2xl font-semibold">{title}</h3>
      {children}
    </section>
  )
}

function App() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 text-gray-900 sm:px-6">
      <h1 className="text-4xl font-bold">Stead DS</h1>

      <ComponentShowcase />

      <h2 className="mt-20 text-3xl font-bold">Tailwind</h2>
      <p className="mt-4 max-w-2xl text-gray-600">
        Estos son los valores que trae Tailwind por defecto. No son los del
        design system Stead: todavía no hemos elegido los nuestros.
      </p>

      <Section title="Colores">
        <div
          className="relative overflow-x-auto"
          role="region"
          aria-label="Paleta de color"
          tabIndex={0}
        >
          <table className="w-full min-w-2xl table-fixed border-separate border-spacing-1 text-xs">
            <thead>
              <tr>
                <th scope="col" className="w-20 text-left font-medium">
                  Color
                </th>
                {shades.map((shade) => (
                  <th key={shade} scope="col" className="font-medium">
                    {shade}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {colors.map((color) => (
                <tr key={color}>
                  <th scope="row" className="text-left text-sm font-medium">
                    {color}
                  </th>
                  {shades.map((shade) => (
                    <td
                      key={shade}
                      title={`${color}-${shade}`}
                      className="h-10 rounded-md"
                      style={{
                        backgroundColor: `var(--color-${color}-${shade})`,
                      }}
                    >
                      <span className="sr-only">{`${color}-${shade}`}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Espaciado">
        <ul className="space-y-2 text-sm">
          {spacing.map((step) => (
            <li key={step} className="flex items-center gap-4">
              <span className="w-8 shrink-0 font-medium">{step}</span>
              <span className="w-14 shrink-0 text-gray-600">{step * 4} px</span>
              <span className="min-w-0 flex-1 overflow-x-auto">
                <span
                  className="block h-4 bg-gray-400"
                  style={{ width: `calc(var(--spacing) * ${step})` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Radios">
        <ul className="flex flex-wrap gap-6 text-sm">
          {radii.map(({ name, value, label }) => (
            <li key={name} className="w-24">
              <div
                className="mb-2 size-24 border border-gray-400 bg-gray-100"
                style={{ borderRadius: value }}
              />
              <p className="font-medium">{name}</p>
              <p className="text-gray-600">{label}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Tamaños de texto">
        <ul className="space-y-4">
          {textSizes.map(({ name, px }) => (
            <li key={name} className="flex items-baseline gap-4">
              <span className="w-20 shrink-0 text-sm font-medium">
                text-{name}
              </span>
              <span className="w-14 shrink-0 text-sm text-gray-600">
                {px} px
              </span>
              <span
                className="whitespace-nowrap"
                style={{
                  fontSize: `var(--text-${name})`,
                  lineHeight: `var(--text-${name}--line-height)`,
                }}
              >
                Aa
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Iconos de Tabler">
        <ul className="grid grid-cols-2 gap-6 text-sm sm:grid-cols-4 lg:grid-cols-8">
          {icons.map(({ name, Icon }) => (
            <li key={name} className="flex flex-col items-center gap-2">
              <Icon size={32} aria-hidden="true" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  )
}

export default App
