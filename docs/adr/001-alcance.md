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

#### 1. Todo valor visual sale de un token

El token se llama por su uso, no por su aspecto: por ejemplo, «acción principal» y no «verde azulado».

**Cómo se comprueba:** en `src/components` y `src/screens` no hay hex, medidas en `px`, valores entre corchetes, tamaños de icono puestos como número ni colores de fábrica de Tailwind, como `bg-teal-700`.

#### 2. Las pantallas se montan con componentes de Stead DS

Si falta uno, el agente para, avisa y lo propone, sin construir nada. Para crearlo hace falta mi visto bueno por escrito.

**Cómo se comprueba:** en `src/screens` no hay botones, campos ni tarjetas hechos a mano, ni trozos copiados de un componente. Cada componente nuevo tiene su propuesta aprobada.

#### 3. La misma idea se llama igual en todos los componentes

Ningún token ni prop nuevo repite un significado que ya existía.

**Cómo se comprueba:** al comparar las props de todos los componentes, no hay dos nombres para lo mismo, como hoy `icon` e `iconLeft`.

#### 4. Todo cumple WCAG 2.2 AA

Cada componente y cada pantalla cumplen el nivel AA. Como mínimo:

- El texto tiene un contraste de al menos **4,5:1** con su fondo (3:1 si es texto grande).
- Los bordes de los controles, los iconos con significado y el indicador de foco tienen un contraste de al menos **3:1**.
- Todo se puede usar **solo con teclado** y el **foco se ve siempre**.
- Las zonas que se pueden pulsar miden al menos **24 × 24 px**.
- **El color nunca es la única pista:** un estado (error, aviso, éxito) va siempre acompañado de un texto o un icono.
- Todo campo tiene su etiqueta, y todo botón sin texto tiene una descripción para lectores de pantalla (`aria-label`).

**Cómo se comprueba:** en la PR se indican los contrastes de las combinaciones de color nuevas y se recorre el cambio con el teclado (Tab, Mayús + Tab, Intro y Espacio) para confirmar que todo funciona y que el foco se ve.

#### 5. Cada componente se construye desde cero, con nuestra tecnología

Los componentes se escriben en React con TypeScript y se estilan con Tailwind usando tokens. No se instalan ni se usan librerías de componentes (MUI, Chakra, Ant Design, shadcn/ui, Radix, Headless UI o similares). Los iconos salen solo de Tabler Icons.

**Cómo se comprueba:** el cambio no añade al proyecto ninguna librería de componentes (se revisa `package.json`) y todos los iconos que usa se importan de Tabler Icons.

### Documentación

Un componente no está terminado hasta que está documentado.

**Cómo se comprueba:** tiene historias en Storybook con todas sus variantes, tamaños y estados, y una fila en [`docs/componentes.md`](../componentes.md).

### Lista de comprobación para cada PR

Estos principios se comprueban **a mano, en cada PR**, con esta lista. Quien abre la PR la copia en la descripción. Quien revisa comprueba que es verdad.

```markdown
- [ ] 1. Todos los valores visuales salen de un token: no hay hex, px, valores entre corchetes ni colores de fábrica de Tailwind.
- [ ] 2. Las pantallas solo usan componentes de Stead DS, y no se ha creado ninguno sin el visto bueno de Ana.
- [ ] 3. La misma idea se llama igual en todos los componentes, y no hay tokens ni props nuevos que repitan un significado.
- [ ] 4. Cumple WCAG 2.2 AA: contrastes nuevos indicados y cambio recorrido con el teclado.
- [ ] 5. No se añade ninguna librería de componentes, y los iconos son de Tabler Icons.
- [ ] Documentación: cada componente nuevo o cambiado tiene sus historias de Storybook y su fila en docs/componentes.md.
```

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
