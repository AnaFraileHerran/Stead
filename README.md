# Stead DS

**Stead DS** es el design system de **Stead**, una app de salud y bienestar con clases online de yoga y pilates. Reúne en un solo sitio las decisiones de diseño y los componentes con los que se construye la app.

> **Estado: empezando de cero.** Todavía no hay tokens ni componentes. Este README describe lo que vamos a construir.

## Qué es Stead

En Stead, cada persona entra en su portal y tiene su salud a mano:

- **Recetas y medicación:** qué tiene recetado y qué tiene que tomar.
- **Análisis y chequeos:** los que se ha hecho durante el año.
- **Citas:** las que tiene con sus especialistas, por ejemplo con el dentista.
- **Consultas:** puede grabarlas y tomar notas.
- **Agente de IA:** puede hablar con él sobre cómo se siente.
- **Objetivos:** cuántas revisiones quiere hacerse al año (vista, dientes, medicina general).
- **Nutrición:** para cuidar su alimentación.
- **Yoga y pilates:** clases online.
- **Panel de datos:** métricas para seguirlo todo.

## Qué es Stead DS

Stead DS es la base común entre diseño y código:

- **Tokens:** los valores básicos (color, tipografía, espaciado) guardados con nombre, como las variables de Figma.
- **Componentes:** las piezas reutilizables de la interfaz, como botones, campos o tarjetas.
- **Patrones:** combinaciones de componentes que resuelven una tarea completa, como revisar la medicación del día.
- **Documentación:** cuándo y cómo usar cada pieza.

## Para quién es

- **Diseño:** para crear pantallas coherentes sin empezar cada una desde cero.
- **Desarrollo:** para montar la app con componentes ya resueltos y documentados.
- **Agentes de IA que trabajen en el repo:** para que usen las piezas y reglas existentes en lugar de inventar otras.

Quienes usan Stead no ven Stead DS directamente, pero son quienes más notan si funciona: una app de salud tiene que ser clara, accesible y consistente.

## Qué vamos a construir

| Bloque | Qué incluye | Estado |
|---|---|---|
| Base del proyecto | React con TypeScript, Vite, Tailwind, Tabler Icons y Storybook | Pendiente |
| Tokens | Color, tipografía, espaciado | Pendiente |
| Componentes básicos | Botón, campo de texto, etiqueta, tarjeta | Pendiente |
| Recetas y medicación | Lista de recetas, toma de medicación | Pendiente |
| Análisis, chequeos y citas | Resultados, historial, próxima cita | Pendiente |
| Consultas | Grabación y notas | Pendiente |
| Nutrición | Por definir | Pendiente |
| Yoga y pilates | Clases online | Pendiente |
| Agente de IA | Conversación | Pendiente |
| Objetivos y panel | Progreso de revisiones, métricas y gráficos | Pendiente |

La lista es un punto de partida y cambiará a medida que avance el diseño.

## Tecnología prevista

- [React](https://react.dev) con [TypeScript](https://www.typescriptlang.org): para construir los componentes. TypeScript avisa si una pieza se usa con una opción que no existe.
- [Vite](https://vite.dev): para ver los cambios al momento mientras se trabaja.
- [Tailwind](https://tailwindcss.com): para los estilos.
- [Tabler Icons](https://tabler.io/icons): para los iconos.
- [Storybook](https://storybook.js.org): el catálogo donde se ve, se prueba y se documenta cada componente.

No usamos ninguna librería de componentes: los creamos desde cero.

Para trabajar en el proyecto hacen falta [Git](https://git-scm.com/downloads) y [Node.js](https://nodejs.org/es) en versión LTS, 22.12 o superior. Las instrucciones de instalación se añadirán cuando exista la base del proyecto.
