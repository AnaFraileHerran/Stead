# Stead DS

**Stead DS** es el design system de **Stead**, una app de salud y bienestar con clases online de yoga y pilates. Reúne en un solo sitio las decisiones de diseño y los componentes con los que se construye la app.

> **Estado: en construcción.** Ya están la base del proyecto, los tokens y los primeros componentes, que ya usan los tokens.

- **[Ver los componentes en Storybook](https://anafraileherran.github.io/Stead/)**
- **[Ver el estado de cada componente](docs/componentes.md)**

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
| Base del proyecto | React con TypeScript, Vite, Tailwind, Tabler Icons y Storybook | Hecho |
| Tokens | Color, tipografía, espaciado | En curso: hechos en [`tokens/tokens.json`](tokens/tokens.json) y conectados a los componentes. Falta el grosor del trazo de los iconos |
| Componentes básicos | Botón, campo de texto, campo de varias líneas, etiqueta, tarjeta, diálogo, aviso | Hecho |
| Recetas y medicación | Lista de recetas, toma de medicación | Pendiente |
| Análisis, chequeos y citas | Resultados, historial, próxima cita | Pendiente |
| Consultas | Grabación y notas | Pendiente |
| Nutrición | Por definir | Pendiente |
| Yoga y pilates | Clases online | Pendiente |
| Agente de IA | Conversación | Pendiente |
| Objetivos y panel | Progreso de revisiones, métricas y gráficos | Pendiente |

La lista es un punto de partida y cambiará a medida que avance el diseño.

## Tecnología

- [React](https://react.dev) con [TypeScript](https://www.typescriptlang.org): para construir los componentes. TypeScript avisa si una pieza se usa con una opción que no existe.
- [Vite](https://vite.dev): para ver los cambios al momento mientras se trabaja.
- [Tailwind](https://tailwindcss.com): para los estilos.
- [Tabler Icons](https://tabler.io/icons): para los iconos.
- [Storybook](https://storybook.js.org): el catálogo donde se ve, se prueba y se documenta cada componente.

No usamos ninguna librería de componentes: los creamos desde cero.

## Cómo arrancarlo

Hacen falta [Git](https://git-scm.com/downloads) y [Node.js](https://nodejs.org/es) en versión LTS: 22.13 o superior de la 22, o desde la 24.

```bash
git clone https://github.com/AnaFraileHerran/Stead.git
cd Stead
npm ci
```

| Comando | Qué hace |
|---|---|
| `npm run storybook` | Abre Storybook en http://localhost:6006 |
| `npm run dev` | Abre los componentes, la página Tailwind y las pantallas en http://localhost:3000 |
| `npm run lint` | Revisa el código y avisa de fallos |
| `npm run tokens` | Actualiza los estilos y la tabla de clases cuando cambia `tokens.json` |
| `npm run tokens --check` | Comprueba que están al día, sin cambiarlos |
| `npm run build` | Compila la página de muestra |

El Storybook público se actualiza solo con cada cambio en `main`.
