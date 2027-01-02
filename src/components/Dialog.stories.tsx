import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, waitFor } from 'storybook/test'
import { comprobarAnillo } from '../stories/teclado/recorrer'
import { Button, Dialog, Textarea, type DialogProps } from './index'

/** Un Dialog con el botón que lo abre, como en una pantalla. */
function ConBoton({ abrir, footer, ...props }: Pick<DialogProps, 'title' | 'children'> & {
  abrir: string
  footer?: (cerrar: () => void) => DialogProps['footer']
}) {
  const [open, setOpen] = useState(false)
  const cerrar = () => setOpen(false)
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        {abrir}
      </Button>
      <Dialog {...props} open={open} onClose={cerrar} footer={footer?.(cerrar)} />
    </>
  )
}

const accionesDeBorrar = (cerrar: () => void) => (
  <>
    <Button variant="secondary" onClick={cerrar}>
      Cancelar
    </Button>
    <Button variant="error" onClick={cerrar}>
      Borrar receta
    </Button>
  </>
)

const meta = {
  title: 'Componentes/Dialog',
  component: Dialog,
  args: {
    title: '¿Borrar la receta de ibuprofeno?',
    children: 'Dejarás de recibir sus avisos. No se puede deshacer.',
    open: false,
    onClose: () => {},
  },
  argTypes: {
    // Lo maneja el botón de cada historia.
    open: { control: false },
    children: { control: 'text' },
    footer: { control: false },
    // No se pueden usar: el nombre del diálogo es su título.
    'aria-label': { table: { disable: true } },
    'aria-labelledby': { table: { disable: true } },
  },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: ({ title, children }) => (
    <ConBoton abrir="Borrar receta" title={title} footer={accionesDeBorrar}>
      {children}
    </ConBoton>
  ),
}

export const ConUnCampo: Story = {
  name: 'Con un campo',
  render: () => (
    <ConBoton
      abrir="Anular cita"
      title="Anular la cita con tu fisioterapeuta"
      footer={(cerrar) => <Button onClick={cerrar}>Anular cita</Button>}
    >
      <Textarea label="Motivo" hint="Es opcional." rows={3} />
    </ConBoton>
  ),
}

export const SinAcciones: Story = {
  name: 'Sin acciones',
  render: () => (
    <ConBoton abrir="¿Qué es el ayuno?" title="Qué significa venir en ayunas">
      No comas nada en las 8 horas antes del análisis. Puedes beber agua.
    </ConBoton>
  ),
}

/**
 * **Prueba de teclado.** Abre el diálogo con Enter y comprueba que:
 * - el foco entra en el diálogo y pasa por la X, «Cancelar» y «Borrar receta», en orden;
 * - en cada uno se ve el anillo de foco doble;
 * - al cerrarlo, el foco vuelve al botón que lo abrió.
 *
 * Termina con el diálogo abierto, para que el panel de accesibilidad lo revise. La tecla Esc no se puede
 * simular aquí, porque la gestiona el navegador: hay que pulsarla de verdad.
 *
 * El resultado está en la pestaña «Interactions».
 */
export const Teclado: Story = {
  render: () => (
    <ConBoton abrir="Abrir" title="¿Borrar la receta de ibuprofeno?" footer={accionesDeBorrar}>
      Dejarás de recibir sus avisos. No se puede deshacer.
    </ConBoton>
  ),
  play: async ({ canvas, step }) => {
    const boton = (name: string) => canvas.getByRole('button', { name })
    const abrir = boton('Abrir')

    await step('Enter abre el diálogo y el foco entra en él', async () => {
      await userEvent.tab()
      await expect(abrir).toHaveFocus()
      await userEvent.keyboard('{Enter}')
      await expect(canvas.getByRole('dialog', { name: '¿Borrar la receta de ibuprofeno?' })).toBeVisible()
      await waitFor(() => expect(boton('Cerrar')).toHaveFocus())
      await comprobarAnillo(boton('Cerrar'))
    })

    await step('Tab pasa por las acciones, en orden, y el foco se ve', async () => {
      for (const nombre of ['Cancelar', 'Borrar receta']) {
        await userEvent.tab()
        await expect(boton(nombre)).toHaveFocus()
        await comprobarAnillo(boton(nombre))
      }
    })

    await step('Al cerrarlo, el foco vuelve al botón que lo abrió', async () => {
      boton('Cerrar').focus()
      await userEvent.keyboard('{Enter}')
      await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull())
      await expect(abrir).toHaveFocus()
    })

    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('dialog')).toBeVisible()
  },
}
