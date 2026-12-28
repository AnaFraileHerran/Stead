import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendar, IconMail } from '@tabler/icons-react'
import { Input } from '../components'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  args: { label: 'Nombre', placeholder: 'Escribe tu nombre' },
  // Orden de las opciones en el panel de controles.
  argTypes: {
    size: { options: ['sm', 'md', 'lg'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Tamaños: Story = {
  render: () => (
    <div className="grid max-w-sm gap-5">
      <Input label="Pequeño" size="sm" placeholder="Escribe aquí" />
      <Input label="Mediano" size="md" placeholder="Escribe aquí" />
      <Input label="Grande" size="lg" placeholder="Escribe aquí" />
    </div>
  ),
}

export const Estados: Story = {
  render: () => (
    <div className="grid max-w-sm gap-5">
      <Input label="Normal" placeholder="Escribe aquí" />
      <Input label="Obligatorio" placeholder="Escribe aquí" required />
      <Input
        label="Con ayuda"
        placeholder="nombre@ejemplo.com"
        hint="Te avisaremos de tus citas aquí."
      />
      <Input
        label="Con error"
        defaultValue="32/01/2027"
        error="Esta fecha no existe. Revisa el día."
      />
      <Input label="Desactivado" defaultValue="000123" disabled />
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: () => (
    <div className="grid max-w-sm gap-5">
      <Input label="Correo" icon={IconMail} placeholder="nombre@ejemplo.com" />
      <Input
        label="Fecha de la cita"
        icon={IconCalendar}
        placeholder="dd/mm/aaaa"
      />
    </div>
  ),
}
