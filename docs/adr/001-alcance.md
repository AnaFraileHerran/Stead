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

### Lo que ganamos

- **Una única fuente de verdad.** Al cambiar un token cambia todo lo que lo usa, sin revisar cada componente.
- **Coherencia sin copiar.** Quien diseña o programa, persona o agente, ya no tiene que copiar `bg-teal-700` de otro componente: usa el token que significa lo mismo.
- **Los huecos del sistema se ven.** Al obligar a parar y avisar, sabremos qué piezas faltan en vez de descubrirlas repetidas y distintas en cada pantalla.
- **Una base accesible.** Fijar AA en todo hace que más personas puedan usar Stead, sea cual sea su forma de acceder. En una app de salud es esencial.
- **Unos límites claros.** Al dejar fuera las gráficas, el modo oscuro, otras marcas y las apps nativas, podemos centrarnos en hacer bien la web.
- **Una misma revisión para todo.** Cada PR se revisa con la misma lista.

### Lo que nos cuesta

- **El código actual no cumple estos principios.** Según la auditoría, los cuatro componentes incumplen el principio 1, porque usan la paleta de Tailwind y números sueltos, y hay nombres que incumplen el 3. Hay que:
  1. Definir los tokens de Stead DS: color con nombres según su uso, espaciado, radios, texto, sombras, iconos y tiempos.
  2. Migrar Button, Input, Card y Badge a esos tokens.
  3. Unificar el foco, que tiene una separación distinta en Button y en Input, y decidir qué rojo significa peligro: Badge usa otro que Button e Input.
  4. Decidir si se cambian los nombres que no siguen el vocabulario común, como `iconLeft` y `padding`, y cómo hacerlo sin romper lo que ya los usa.
  5. Revisar los cuatro componentes con WCAG 2.2 AA. De momento solo se ha medido el contraste del texto de Badge.
- **La pantalla [`src/screens/antes.tsx`](../../src/screens/antes.tsx) se queda como está.** Es la prueba sin reglas y sirve de ejemplo de lo que este ADR quiere evitar. Es la única excepción a los principios y no se usa como modelo.
- **Habrá más paradas al principio.** Con el principio 2, una pantalla puede quedarse bloqueada hasta que exista la pieza que falta. La pantalla «antes» ya señala las primeras candidatas: cabecera de pantalla, mensaje, lista de sugerencias y barra para escribir.
- **La revisión es manual.** Depende de que quien revisa recorra la lista con cuidado, y algún color de la paleta se puede pasar por alto. Si ocurre a menudo, se valorará añadir comprobaciones automáticas en otro ADR.
- **El producto es grande.** Stead DS cubre toda la app, así que falta decidir en qué orden se construye.
- **Ampliar el alcance requiere un ADR nuevo.** Añadir gráficas, modo oscuro, otra marca u otra plataforma no se decide sobre la marcha: se propone en un nuevo ADR que actualice o sustituya a este. Hasta que haya gráficas, el panel no enseña bien cómo evoluciona una métrica.
