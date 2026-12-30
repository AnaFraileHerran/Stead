import {
  IconAlertTriangle,
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconInfoCircle,
  IconMail,
  IconPill,
  IconPlus,
  IconYoga,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'
import { Badge, Button, Card, Input } from './components'

// Muestra de los componentes de Stead DS. Los textos son ejemplos.

function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h3 className="mb-4 text-xl font-semibold">{title}</h3>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>
}

export function ComponentShowcase() {
  return (
    <section className="mt-12">
      <h2 className="text-3xl font-bold">Componentes</h2>

      <Example title="Button">
        <Row>
          <Button>Pedir cita</Button>
          <Button variant="secondary">Ver análisis</Button>
          <Button variant="ghost">Cancelar</Button>
          <Button variant="error">Borrar receta</Button>
        </Row>
        <Row>
          <Button size="sm">Pequeño</Button>
          <Button size="md">Mediano</Button>
          <Button size="lg">Grande</Button>
        </Row>
        <Row>
          <Button iconStart={IconPlus}>Añadir toma</Button>
          <Button variant="secondary" iconEnd={IconArrowRight}>
            Siguiente
          </Button>
          <Button isLoading>Guardando</Button>
          <Button disabled>Desactivado</Button>
        </Row>
      </Example>

      <Example title="Input">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Nombre" placeholder="Escribe tu nombre" required />
          <Input
            label="Correo"
            type="email"
            iconStart={IconMail}
            placeholder="nombre@ejemplo.com"
            hint="Te avisaremos de tus citas aquí."
          />
          <Input
            label="Fecha de la cita"
            iconStart={IconCalendar}
            defaultValue="32/01/2027"
            errorMessage="Esta fecha no existe. Revisa el día."
          />
          <Input label="Número de historia" defaultValue="000123" disabled />
        </div>
      </Example>

      <Example title="Badge">
        <Row>
          <Badge>Pendiente</Badge>
          <Badge variant="info" iconStart={IconInfoCircle}>
            Nuevo
          </Badge>
          <Badge variant="success" iconStart={IconCheck}>
            Tomada
          </Badge>
          <Badge variant="warning" iconStart={IconAlertTriangle}>
            Caduca pronto
          </Badge>
          <Badge variant="error">Olvidada</Badge>
          <Badge size="md" variant="success" iconStart={IconCheck}>
            Tamaño mediano
          </Badge>
        </Row>
      </Example>

      <Example title="Card">
        <div className="grid gap-5 md:grid-cols-3">
          <Card
            title="Ibuprofeno"
            description="Cada 8 horas"
            iconStart={IconPill}
            aside={<Badge variant="success">Al día</Badge>}
            footer={<Button size="sm">Marcar toma</Button>}
          >
            <p className="text-sm">Próxima toma a las 16:00.</p>
          </Card>
          <Card
            variant="elevated"
            title="Yoga suave"
            description="30 min, online"
            iconStart={IconYoga}
            footer={
              <Button size="sm" variant="secondary">
                Reservar
              </Button>
            }
          >
            <p className="text-sm">Hoy a las 19:00.</p>
          </Card>
          <Card
            variant="subtle"
            title="Dentista"
            description="Revisión anual"
            iconStart={IconCalendar}
            footer={
              <Button size="sm" variant="ghost">
                Ver cita
              </Button>
            }
          >
            <p className="text-sm">12 de enero, 10:30.</p>
          </Card>
        </div>
      </Example>
    </section>
  )
}
