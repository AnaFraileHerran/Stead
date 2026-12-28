import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  IconAlertTriangle,
  IconCheck,
  IconInfoCircle,
} from '@tabler/icons-react'
import { Badge } from '../components'

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  args: { children: 'Pendiente' },
  // Orden de las opciones en el panel de controles.
  argTypes: {
    variant: { options: ['neutral', 'info', 'success', 'warning', 'danger'] },
    size: { options: ['sm', 'md'] },
    icon: { control: false },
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
      <Badge variant="danger">Olvidada</Badge>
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
      <Badge variant="info" icon={IconInfoCircle}>
        Nuevo
      </Badge>
      <Badge variant="success" icon={IconCheck}>
        Tomada
      </Badge>
      <Badge variant="warning" icon={IconAlertTriangle}>
        Caduca pronto
      </Badge>
    </div>
  ),
}
