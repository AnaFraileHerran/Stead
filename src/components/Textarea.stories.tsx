import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { recorrerConTab } from '../stories/teclado/recorrer'
import { Textarea } from './index'

const meta = {
  title: 'Componentes/Textarea',
  component: Textarea,
  args: { label: '¿Qué te pasa?', placeholder: 'Por ejemplo, desde cuándo te duele' },
  // Orden de las opciones en el panel de controles.
  argTypes: {
    size: { options: ['sm', 'md', 'lg'] },
    // No se pueden usar: el nombre del campo es su label.
    'aria-label': { table: { disable: true } },
    'aria-labelledby': { table: { disable: true } },
  },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Tamaños: Story = {
  render: () => (
    <div className="grid max-w-sm gap-5">
      <Textarea label="Pequeño" size="sm" placeholder="Escribe aquí" />
      <Textarea label="Mediano" size="md" placeholder="Escribe aquí" />
      <Textarea label="Grande" size="lg" placeholder="Escribe aquí" />
    </div>
  ),
}

export const Estados: Story = {
  render: () => (
    <div className="grid max-w-sm gap-5">
      <Textarea label="Normal" placeholder="Escribe aquí" />
      <Textarea label="Obligatorio" placeholder="Escribe aquí" required />
      <Textarea label="Con ayuda" placeholder="Escribe aquí" hint="Tu médico lo leerá antes de la cita." />
      <Textarea label="Con error" defaultValue="Dolor" errorMessage="Cuéntalo con algo más de detalle." />
      <Textarea
        label="No válido, con ayuda"
        defaultValue="Dolor"
        invalid
        hint="Di dónde te duele y desde cuándo."
      />
      <Textarea label="Desactivado" defaultValue="Revisión anual" disabled />
    </div>
  ),
}

/**
 * **Prueba de teclado.** Recorre los campos con Tab y comprueba que:
 * - el foco pasa por el campo normal y el que tiene un error, en orden, y se salta el desactivado;
 * - en cada uno se ve el anillo de foco doble;
 * - se puede escribir en el campo que tiene el foco, y Enter añade una línea.
 *
 * El resultado está en la pestaña «Interactions».
 */
export const Teclado: Story = {
  render: () => (
    <div className="grid max-w-sm gap-5">
      <Textarea label="Síntomas" />
      <Textarea label="Alergias" defaultValue="Sí" errorMessage="Escribe a qué tienes alergia." />
      <Textarea label="Motivo de la cita" defaultValue="Revisión anual" disabled />
    </div>
  ),
  play: async ({ canvas, canvasElement, step }) => {
    const campo = (name: string) => canvas.getByRole('textbox', { name })

    await step('Tab para en cada campo, salvo en el desactivado, y el foco se ve', () =>
      recorrerConTab(canvasElement, ['Síntomas', 'Alergias'].map(campo)),
    )

    await step('Se puede escribir, y Enter añade una línea', async () => {
      campo('Síntomas').focus()
      await userEvent.keyboard('Tos{Enter}Fiebre')
      await expect(campo('Síntomas')).toHaveValue('Tos\nFiebre')
    })
  },
}
