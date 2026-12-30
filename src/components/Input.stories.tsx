import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendar, IconMail } from '@tabler/icons-react'
import { expect, userEvent } from 'storybook/test'
import { recorrerConTab } from '../stories/teclado/recorrer'
import { Input } from './index'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  args: { label: 'Nombre', placeholder: 'Escribe tu nombre' },
  // Orden de las opciones en el panel de controles.
  argTypes: {
    size: { options: ['sm', 'md', 'lg'] },
    iconStart: { control: false },
    // No se pueden usar: el nombre del campo es su label.
    'aria-label': { table: { disable: true } },
    'aria-labelledby': { table: { disable: true } },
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
        errorMessage="Esta fecha no existe. Revisa el día."
      />
      <Input
        label="No válido, con ayuda"
        defaultValue="32/01/2027"
        invalid
        hint="Escribe una fecha que exista, como 31/01/2027."
      />
      <Input label="Desactivado" defaultValue="000123" disabled />
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: () => (
    <div className="grid max-w-sm gap-5">
      <Input label="Correo" iconStart={IconMail} placeholder="nombre@ejemplo.com" />
      <Input
        label="Fecha de la cita"
        iconStart={IconCalendar}
        placeholder="dd/mm/aaaa"
      />
    </div>
  ),
}

/**
 * **Prueba de teclado.** Recorre los campos con Tab y comprueba que:
 * - el foco pasa por el campo normal, el que tiene icono y el que tiene un error, en orden, y se salta el desactivado;
 * - en cada uno se ve el anillo de foco doble;
 * - se puede escribir en el campo que tiene el foco.
 *
 * El resultado está en la pestaña «Interactions».
 */
export const Teclado: Story = {
  render: () => (
    <div className="grid max-w-sm gap-5">
      <Input label="Nombre" placeholder="Escribe tu nombre" />
      <Input label="Correo" iconStart={IconMail} placeholder="nombre@ejemplo.com" />
      <Input label="Fecha" defaultValue="32/01/2027" errorMessage="Esta fecha no existe. Revisa el día." />
      <Input label="Número de historia" defaultValue="000123" disabled />
    </div>
  ),
  play: async ({ canvas, canvasElement, step }) => {
    const campo = (name: string) => canvas.getByRole('textbox', { name })

    await step('Tab para en cada campo, salvo en el desactivado, y el foco se ve', () =>
      recorrerConTab(canvasElement, ['Nombre', 'Correo', 'Fecha'].map(campo)),
    )

    await step('Se puede escribir en el campo que tiene el foco', async () => {
      campo('Nombre').focus()
      await userEvent.keyboard('Ana')
      await expect(campo('Nombre')).toHaveValue('Ana')
    })
  },
}
