import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ReactNode } from 'react'
import { expect, userEvent, waitFor } from 'storybook/test'
import { recorrerConTab } from '../stories/teclado/recorrer'
import { Button, Toast, type ToastProps } from './index'

/** Hace de pantalla: sin ella, todos los avisos de la página saldrían abajo, unos encima de otros. */
const Pantalla = ({ children }: { children: ReactNode }) => <div className="h-28 contain-layout">{children}</div>

/** Un Toast que se abre con un botón y se cierra con su X. */
function ConBoton({ abrir, ...props }: Omit<ToastProps, 'open' | 'onClose'> & { abrir: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="h-40 contain-layout">
      <Button variant="secondary" onClick={() => setOpen(true)}>
        {abrir}
      </Button>
      <Toast {...props} open={open} onClose={() => setOpen(false)} />
    </div>
  )
}

const meta = {
  title: 'Componentes/Toast',
  component: Toast,
  args: { open: true, variant: 'success', children: 'Toma de ibuprofeno marcada', onClose: () => {} },
  // Orden de las opciones en el panel de controles.
  argTypes: {
    variant: { options: ['neutral', 'info', 'success', 'warning', 'error'] },
    children: { control: 'text' },
  },
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Pantalla>
      <Toast {...args} />
    </Pantalla>
  ),
}

export const Variantes: Story = {
  render: () => {
    const textos = {
      neutral: 'Has cambiado tu clase de yoga al martes',
      info: 'Tu cita se ha movido a las 10:30',
      success: 'Toma de ibuprofeno marcada',
      warning: 'Tu receta caduca en 3 días',
      error: 'No se ha guardado. Inténtalo otra vez',
    }
    return (
      <div className="grid">
        {(Object.keys(textos) as (keyof typeof textos)[]).map((variant) => (
          <Pantalla key={variant}>
            <Toast open variant={variant} onClose={() => {}}>
              {textos[variant]}
            </Toast>
          </Pantalla>
        ))}
      </div>
    )
  },
}

export const SinBotonDeCerrar: Story = {
  name: 'Sin botón de cerrar',
  render: () => (
    <Pantalla>
      <Toast open variant="info">
        Guardando tus cambios
      </Toast>
    </Pantalla>
  ),
}

export const AlPulsarUnBoton: Story = {
  name: 'Al pulsar un botón',
  render: () => (
    <ConBoton abrir="Marcar toma" variant="success">
      Toma de ibuprofeno marcada
    </ConBoton>
  ),
}

/**
 * **Prueba de teclado.** Abre el aviso con Enter y comprueba que:
 * - el aviso no se lleva el foco, que sigue en el botón;
 * - el lector de pantalla lo encuentra en una zona que ya existía;
 * - con Tab se llega a la X, el foco se ve y Enter cierra el aviso.
 *
 * El resultado está en la pestaña «Interactions».
 */
export const Teclado: Story = {
  render: () => (
    <ConBoton abrir="Marcar toma" variant="success">
      Toma de ibuprofeno marcada
    </ConBoton>
  ),
  play: async ({ canvas, canvasElement, step }) => {
    const marcar = canvas.getByRole('button', { name: 'Marcar toma' })
    const zona = canvas.getByRole('status')

    await step('Enter abre el aviso, que se anuncia sin llevarse el foco', async () => {
      await expect(zona).toBeEmptyDOMElement()
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await expect(zona).toHaveTextContent('Toma de ibuprofeno marcada')
      await expect(marcar).toHaveFocus()
    })

    await step('Con Tab se llega a la X y el foco se ve', () =>
      recorrerConTab(canvasElement, [canvas.getByRole('button', { name: 'Cerrar aviso' })]),
    )

    await step('Enter cierra el aviso', async () => {
      await userEvent.keyboard('{Enter}')
      await waitFor(() => expect(zona).toBeEmptyDOMElement())
    })
  },
}
