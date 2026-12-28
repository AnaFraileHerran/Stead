# ADR-001 · Alcance y principios

## Estado

Aceptado · 28 de diciembre de 2026 · Autora: Ana Fraile

## Contexto

Stead es una app web de salud y bienestar. Cada persona tiene en su portal un panel con sus datos y métricas, su medicación, sus citas y sus clases online. Stead DS es su design system.

La [auditoría](../audit.md) enseña de dónde partimos:

- **No hay tokens.** Los cuatro componentes (Badge, Button, Card e Input) usan 55 veces colores de Tailwind escritos a mano.
- **La misma idea tiene nombres distintos.** El icono es `icon` en tres componentes e `iconLeft` en Button. Card llama `padding` a lo que los demás llaman `size`.
- **Sin reglas, un agente improvisa.** En la pantalla `src/screens/antes.tsx` puso 10 valores a mano y copió la cabecera de Card, porque no había una cabecera de pantalla.

Antes de seguir creando piezas hace falta decidir qué cubre Stead DS y qué reglas cumple.

## Decisión

### Alcance

| | Qué decidimos |
|---|---|
| **Producto** | Todo Stead: panel de datos y métricas, objetivos, recetas y medicación, análisis y chequeos, citas, consultas, nutrición, yoga y pilates, y agente de IA |
| **Quién lo usa** | Yo, los agentes de IA que trabajan en el repositorio y un equipo de diseño y desarrollo |
| **Marca** | Una: Stead |
| **Plataforma** | Web, con React |
| **Componentes** | Propios, sin librería de componentes |
| **Estilos e iconos** | Tailwind y Tabler Icons |
| **Modos** | Claro. Los tokens se preparan para añadir el oscuro sin tocar los componentes |

**Queda fuera por ahora:** las gráficas, el modo oscuro, otras marcas y las apps nativas de iOS o Android. Mientras tanto, el panel enseña las métricas con cifras y texto.

### Principios

Cada principio se puede comprobar: se cumple o no se cumple.

1. **Todo valor visual sale de un token, y el token se llama por su uso.** Por ejemplo, «acción principal» y no «verde azulado».
   - *Se comprueba:* en `src/components` y `src/screens` no hay hex, medidas en `px`, valores entre corchetes, tamaños de icono puestos como número ni colores de fábrica de Tailwind, como `bg-teal-700`.

2. **Las pantallas se montan con componentes de Stead DS. Si falta uno, el agente para, avisa y lo propone, sin construir nada.**
   - *Se comprueba:* en `src/screens` no hay botones, campos ni tarjetas hechos a mano, ni trozos copiados de un componente. Antes de crear un componente nuevo, su propuesta tiene mi visto bueno por escrito.

3. **La misma idea se llama igual en todos los componentes.**
   - *Se comprueba:* al comparar las props de todos los componentes, no hay dos nombres para lo mismo, como hoy `icon` e `iconLeft`.

4. **Todo cumple WCAG 2.2 nivel AA.**
   - *Se comprueba:* el texto tiene un contraste de 4,5:1 o más (3:1 si es grande), y los bordes e iconos necesarios para entender un control, 3:1. Todo se puede usar con el teclado y con el foco visible. Las zonas que se pulsan miden al menos 24 × 24 px o tienen la separación que pide la norma. Ningún estado depende solo del color. El resto de criterios AA se revisa a mano en cada pantalla.

5. **Ningún componente está terminado sin su documentación.**
   - *Se comprueba:* tiene historias en Storybook con todas sus variantes, tamaños y estados, y una fila en [`docs/componentes.md`](../componentes.md).

### Cómo se comprueban

A mano, en cada PR, con esta lista:

- [ ] Todos los valores visuales salen de un token.
- [ ] Las pantallas solo usan componentes de Stead DS, y no se ha creado ninguno sin mi visto bueno.
- [ ] La misma idea se llama igual en todos los componentes.
- [ ] Cumple WCAG 2.2 AA.
- [ ] Cada componente nuevo o cambiado tiene su documentación al día.

## Consecuencias

**Qué ganamos**

- Cambiar un color de marca será cambiar un token, no revisar cada componente.
- Un agente o alguien nuevo en el equipo sabe qué puede usar y cuándo tiene que parar.
- Cada PR se revisa con la misma lista.

**Qué nos cuesta**

- El alcance es grande: cubre toda la app. Habrá que decidir en qué orden se construye.
- Sin gráficas, el panel no enseña bien cómo evoluciona una métrica. Para añadirlas hará falta otro ADR.
- La revisión es manual: depende de que alguien la haga con atención en cada PR.
- Parar a proponer cada componente que falta hace más lentas las primeras pantallas.
- Habrá que cambiar nombres que ya se usan y actualizar sus historias y pantallas.

**Qué hay que arreglar**

Hoy no se cumplen todos los principios:

- **Principio 1:** faltan los tokens. Hay que sustituir los valores a mano de las secciones 3 y 5 de la auditoría.
- **Principio 2:** falta una cabecera de pantalla, que en `antes.tsx` está copiada de Card.
- **Principio 3:** hay que unificar los nombres de la sección 4 de la auditoría.
- **Principio 4:** falta una revisión completa. De momento solo se ha medido el contraste del texto de Badge.
