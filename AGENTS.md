# Manual para agentes

Lee este archivo antes de cada tarea en este repositorio.

## Qué es

**Stead DS** es el design system de Ana Fraile para **Stead**, la app de salud y bienestar con clases online de yoga y pilates. El [README](README.md) explica qué incluye y qué está pendiente.

## Tecnología

- **React con TypeScript y Vite** como base del proyecto.
- **Storybook** como catálogo para ver, probar y documentar cada componente.
- **Tailwind** para los estilos.
- **Tabler Icons** para los iconos.
- **Ninguna librería de componentes:** los componentes los creamos desde cero.

## Cómo trabajamos

- En español.
- Siempre en una rama con PR; nunca directamente en `main`.
- Explicando los cambios sin jerga.
- Si cambias `package.json`, actualiza `package-lock.json` en la misma PR.

## Decisiones

- Las decisiones del design system viven en `docs/adr/`.
- Léelas antes de proponer cualquier cambio que afecte al alcance o a los principios.
- Nunca las contradigas sin escribir un ADR nuevo.
- Apunta cada ADR nuevo en esta lista, en la misma PR:
  - [ADR-001 · Alcance y principios](docs/adr/001-alcance.md)
