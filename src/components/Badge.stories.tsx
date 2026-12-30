import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  IconAlertTriangle,
  IconCheck,
  IconInfoCircle,
} from '@tabler/icons-react'
import { recorrerConTab } from '../stories/teclado/recorrer'
import { Badge } from './index'

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  args: { children: 'Pendiente' },
  // Orden de las opciones en el panel de controles.
  argTypes: {
    variant: { options: ['neutral', 'info', 'success', 'warning', 'error'] },
    size: { options: ['sm', 'md'] },
    iconStart: { control: false },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variantes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="neutral">Pendiente</Badge>
      <Badge variant="info">Nuevo</Badge>
      <Badge variant="success">Tomada</Badge>
      <Badge variant="warning">Caduca pronto</Badge>
      <Badge variant="error">Olvidada</Badge>
    </div>
  ),
}

export const Tamaños: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge size="sm">Pequeño</Badge>
      <Badge size="md">Mediano</Badge>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="info" iconStart={IconInfoCircle}>
        Nuevo
      </Badge>
      <Badge variant="success" iconStart={IconCheck}>
        Tomada
      </Badge>
      <Badge variant="warning" iconStart={IconAlertTriangle}>
        Caduca pronto
      </Badge>
    </div>
  ),
}

/**
 * **Prueba de teclado.** Comprueba que Tab no para en la etiqueta, porque no es interactiva.
 *
 * El resultado está en la pestaña «Interactions».
 */
export const Teclado: Story = {
  args: { variant: 'success', iconStart: IconCheck, children: 'Tomada' },
  play: async ({ canvasElement, step }) => {
    await step('No es interactivo: Tab no para en él', () => recorrerConTab(canvasElement, []))
  },
}
