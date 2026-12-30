import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconPill } from '@tabler/icons-react'
import { recorrerConTab } from '../stories/teclado/recorrer'
import { Badge, Button, Card } from './index'

const meta = {
  title: 'Componentes/Card',
  component: Card,
  args: {
    title: 'Ibuprofeno',
    description: 'Cada 8 horas',
    children: 'Próxima toma a las 16:00.',
  },
  // Orden de las opciones en el panel de controles.
  argTypes: {
    variant: { options: ['outlined', 'elevated', 'subtle'] },
    size: { options: ['sm', 'md', 'lg'] },
    headingLevel: { control: 'select', options: [2, 3, 4, 5, 6] },
    iconStart: { control: false },
    aside: { control: false },
    footer: { control: false },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variantes: Story = {
  render: (args) => (
    <div className="grid gap-5 sm:grid-cols-3">
      <Card {...args} variant="outlined" title="Con borde" />
      <Card {...args} variant="elevated" title="Con sombra" />
      <Card {...args} variant="subtle" title="Con fondo" />
    </div>
  ),
}

export const Tamaños: Story = {
  render: (args) => (
    <div className="grid items-start gap-5 sm:grid-cols-3">
      <Card {...args} size="sm" title="Pequeño" />
      <Card {...args} size="md" title="Mediano" />
      <Card {...args} size="lg" title="Grande" />
    </div>
  ),
}

/**
 * El título es un h3 si no se dice otra cosa. Si la tarjeta va justo debajo del título de la pantalla (h1),
 * lleva `headingLevel={2}` para no saltarse un nivel. Se ve igual: solo cambia lo que oye quien usa un
 * lector de pantalla.
 */
export const NivelDelTitulo: Story = {
  name: 'Nivel del título',
  args: { headingLevel: 2, className: 'max-w-sm' },
}

export const ConIcono: Story = {
  name: 'Con icono',
  args: { iconStart: IconPill, className: 'max-w-sm' },
}

export const ConPie: Story = {
  name: 'Con pie',
  args: {
    footer: <Button size="sm">Marcar toma</Button>,
    className: 'max-w-sm',
  },
}

export const SinCabecera: Story = {
  name: 'Sin cabecera',
  args: {
    title: undefined,
    description: undefined,
    className: 'max-w-sm',
  },
}

export const Completa: Story = {
  args: {
    iconStart: IconPill,
    aside: <Badge variant="success">Al día</Badge>,
    footer: <Button size="sm">Marcar toma</Button>,
    className: 'max-w-sm',
  },
}

export const Estrecha: Story = {
  args: {
    title: 'Paracetamol',
    iconStart: IconPill,
    aside: <Badge variant="warning">Caduca pronto</Badge>,
    className: 'max-w-60',
  },
}

/**
 * **Prueba de teclado.** Recorre la tarjeta con Tab y comprueba que:
 * - el foco pasa solo por los botones de dentro, en orden, y no por la tarjeta;
 * - en cada uno se ve el anillo de foco doble.
 *
 * El resultado está en la pestaña «Interactions».
 */
export const Teclado: Story = {
  args: {
    iconStart: IconPill,
    aside: <Badge variant="success">Al día</Badge>,
    footer: (
      <>
        <Button size="sm">Marcar toma</Button>
        <Button size="sm" variant="secondary">
          Ver receta
        </Button>
      </>
    ),
    className: 'max-w-sm',
  },
  play: async ({ canvas, canvasElement, step }) => {
    await step('Tab para solo en los botones de dentro, no en la tarjeta, y el foco se ve', () =>
      recorrerConTab(
        canvasElement,
        ['Marcar toma', 'Ver receta'].map((name) => canvas.getByRole('button', { name })),
      ),
    )
  },
}
