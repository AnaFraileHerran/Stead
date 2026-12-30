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

Las decisiones del design system se guardan en `docs/adr/`, cada una en un ADR (*Architecture Decision Record*, registro de decisiones): un documento corto que explica qué se decidió, por qué y qué implica.

- **Léelas antes de proponer un cambio:** si el cambio afecta al alcance o a los principios de Stead DS, lee primero los ADR de `docs/adr/`.
- **No las contradigas sin un ADR nuevo:** si un cambio va en contra de una decisión, no lo hagas sin más. Primero escribe un ADR nuevo que explique la nueva decisión y diga a cuál actualiza o sustituye.
- **Apunta cada ADR nuevo aquí:** añádelo a la lista de abajo en la misma PR en la que lo creas.

| ADR | Qué decide | Estado |
|---|---|---|
| [ADR-001 · Alcance y principios](docs/adr/001-alcance.md) | Qué entra en Stead DS (web en React, una sola marca, WCAG 2.2 AA) y los cinco principios que se comprueban en cada PR. | Aceptado |
| [ADR-002 · Nombres de props y variantes](docs/adr/002-api.md) | Los nombres salen de `docs/prop-map.md`, se elige el que un agente usaría por defecto, los atributos de HTML no se renombran y los nombres nuevos los decide Ana. | Aceptado |
