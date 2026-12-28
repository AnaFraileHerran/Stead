import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconArrowRight, IconPlus } from '@tabler/icons-react'
import { Button } from '../components'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Pedir cita' },
  parameters: {
    docs: {
      description: {
        component:
          'Botón con forma de píldora: los extremos son totalmente redondos en todas las variantes y tamaños, también a ancho completo.',
      },
    },
  },
  // Orden de las opciones en el panel de controles.
  argTypes: {
    variant: { options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { options: ['sm', 'md', 'lg'] },
    iconLeft: { control: false },
    iconRight: { control: false },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variantes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Pedir cita</Button>
      <Button variant="secondary">Ver análisis</Button>
      <Button variant="ghost">Cancelar</Button>
      <Button variant="danger">Borrar receta</Button>
    </div>
  ),
}

export const Tamaños: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Pequeño</Button>
      <Button size="md">Mediano</Button>
      <Button size="lg">Grande</Button>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button iconLeft={IconPlus}>Añadir toma</Button>
      <Button iconRight={IconArrowRight}>Siguiente</Button>
    </div>
  ),
}

export const Estados: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Normal</Button>
      <Button loading>Cargando</Button>
      <Button disabled>Desactivado</Button>
    </div>
  ),
}

export const AnchoCompleto: Story = {
  name: 'Ancho completo',
  args: { fullWidth: true },
}
