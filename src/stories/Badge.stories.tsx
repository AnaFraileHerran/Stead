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
  argTypes: {
    icon: { control: false },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Principal: Story = {}

export const Significados: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge tone="neutral">Pendiente</Badge>
      <Badge tone="info">Nuevo</Badge>
      <Badge tone="success">Tomada</Badge>
      <Badge tone="warning">Caduca pronto</Badge>
      <Badge tone="danger">Olvidada</Badge>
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

export const Iconos: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge tone="info" icon={IconInfoCircle}>
        Nuevo
      </Badge>
      <Badge tone="success" icon={IconCheck}>
        Tomada
      </Badge>
      <Badge tone="warning" icon={IconAlertTriangle}>
        Caduca pronto
      </Badge>
    </div>
  ),
}
