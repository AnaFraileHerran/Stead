import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconArrowRight, IconPlus, IconTrash } from '@tabler/icons-react'
import { useState } from 'react'
import { expect, fn, userEvent } from 'storybook/test'
import { recorrerConTab } from '../stories/teclado/recorrer'
import { Button, type ButtonProps } from './index'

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

/** Sin texto a la vista, el nombre va en `aria-label` y dice qué hace el botón, no qué se ve. */
export const SoloIcono: Story = {
  name: 'Solo icono',
  args: { children: undefined, variant: 'secondary', iconLeft: IconTrash, 'aria-label': 'Borrar receta' },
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

/** Un botón que se pone a cargar al pulsarlo, como al guardar una toma. */
function BotonQueCarga({ onClick }: Pick<ButtonProps, 'onClick'>) {
  const [cargando, setCargando] = useState(false)
  return (
    <Button
      loading={cargando}
      onClick={(evento) => {
        onClick?.(evento)
        setCargando(true)
      }}
    >
      Marcar toma
    </Button>
  )
}

/**
 * **Prueba de teclado.** Recorre los botones con Tab y comprueba que:
 * - el foco pasa por las cuatro variantes y por el botón que se pone a cargar, en orden, y se salta el desactivado;
 * - en cada uno se ve el anillo de foco doble;
 * - Enter y Espacio lo pulsan;
 * - al ponerse a cargar conserva el foco y no se puede volver a pulsar.
 *
 * El resultado está en la pestaña «Interactions».
 */
export const Teclado: Story = {
  args: { onClick: fn() },
  render: ({ onClick }) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={onClick}>Pedir cita</Button>
      <Button variant="secondary">Ver análisis</Button>
      <Button variant="ghost">Cancelar</Button>
      <Button variant="danger">Borrar receta</Button>
      <Button disabled>Desactivado</Button>
      <BotonQueCarga onClick={onClick} />
    </div>
  ),
  play: async ({ args, canvas, canvasElement, step }) => {
    const boton = (name: string) => canvas.getByRole('button', { name })

    await step('Tab para en cada botón, salvo en el desactivado, y el foco se ve', () =>
      recorrerConTab(
        canvasElement,
        ['Pedir cita', 'Ver análisis', 'Cancelar', 'Borrar receta', 'Marcar toma'].map(boton),
      ),
    )

    await step('Enter y Espacio pulsan el botón', async () => {
      boton('Pedir cita').focus()
      await userEvent.keyboard('{Enter}')
      await userEvent.keyboard(' ')
      await expect(args.onClick).toHaveBeenCalledTimes(2)
    })

    await step('Al ponerse a cargar, el botón conserva el foco y no se puede volver a pulsar', async () => {
      boton('Marcar toma').focus()
      await userEvent.keyboard('{Enter}')
      await expect(boton('Marcar toma')).toHaveAttribute('aria-busy', 'true')
      await expect(boton('Marcar toma')).toHaveFocus()
      await userEvent.keyboard('{Enter}')
      await userEvent.keyboard(' ')
      await expect(args.onClick).toHaveBeenCalledTimes(3)
    })
  },
}
