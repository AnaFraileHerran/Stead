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

Son valores visuales el color, el espaciado, los radios, el texto, las sombras, el tamaño de los iconos y los tiempos de las animaciones. El token se llama por su uso, no por su aspecto: por ejemplo, «acción principal» y no «verde azulado».

Todos los tokens se definen en `tokens/tokens.json`. Los hay de tres tipos: los **primitivos** guardan el valor (un verde concreto); los **semánticos** dicen para qué se usa (acción principal) y apuntan a un primitivo; y los **de componente**, que son opcionales, guardan una decisión propia de un componente y apuntan a un semántico. Las pantallas usan solo los semánticos. Los componentes usan los semánticos o, si existen, sus propios tokens de componente. El [manual de tokens](../../tokens/README.md) explica cómo se construye cada uno.

**Cómo se comprueba:** en `src/components` y `src/screens` no hay hex, medidas en `px`, valores entre corchetes, tamaños de icono puestos como número ni valores de fábrica de Tailwind, como `bg-teal-700` o `rounded-lg`. Cada valor visual usa un token semántico de `tokens/tokens.json` o, en un componente, uno de los suyos; nunca uno primitivo.

#### 2. Las pantallas se montan con componentes de Stead DS

Si falta uno, el agente para, avisa y lo propone, sin construir nada. Para crearlo hace falta mi visto bueno por escrito.

Cada componente se usa para lo que dice su página Docs de Storybook, y las pantallas no le cambian el aspecto. Para colocarlo, se mete en una caja de maquetación.

**Cómo se comprueba:** en `src/screens` no hay etiquetas HTML `button`, `input`, `select` ni `textarea`, ni clases de fondo, borde, radio o sombra: si una pantalla las necesita, es que falta un componente. Tampoco se pasa `className` a los componentes. En Storybook se mira que cada uno se use para lo que dice su página Docs. La PR que añade un componente enlaza el mensaje donde lo aprobé.

#### 3. La misma idea se llama igual en todos los componentes

Dos props significan lo mismo si se pueden describir con la misma frase, como hoy `icon` e `iconLeft`: «icono antes del texto». Con los tokens pasa igual.

**Cómo se comprueba:** la PR describe en una frase cada prop y cada token nuevos. Se busca esa frase en las tablas de props de Storybook y en `tokens/tokens.json`: si ya hay un nombre para ella, se usa ese.

#### 4. Todo cumple WCAG 2.2 AA

Cada componente y cada pantalla cumplen el nivel AA. En cada PR se comprueban estos seis puntos:

- El texto tiene un contraste de al menos **4,5:1** con su fondo (3:1 si es texto grande).
- Los bordes de los controles, los iconos con significado y el indicador de foco tienen un contraste de al menos **3:1**.
- Todo se puede usar **solo con teclado** y el **foco se ve siempre**.
- Las zonas que se pueden pulsar miden al menos **24 × 24 px**.
- **El color nunca es la única pista:** un estado (error, aviso, éxito) va siempre acompañado de un texto o un icono.
- Todo campo tiene su etiqueta, y todo botón sin texto tiene una descripción para lectores de pantalla (`aria-label`).

**Cómo se comprueba:** los seis puntos, uno a uno, en Storybook para los componentes y en su dirección (por ejemplo, `#/antes`) para las pantallas. La PR indica el contraste de cada combinación de color nueva, y el cambio se recorre con el teclado (Tab, Mayús + Tab, Intro y Espacio) para confirmar que todo funciona y que el foco se ve. Antes de dar por terminada una pantalla, se revisa también con la lista completa de criterios AA.

#### 5. Cada componente se construye desde cero, con nuestra tecnología

Los componentes se escriben en React con TypeScript y se estilan con Tailwind usando tokens. No se instalan ni se usan librerías de componentes (MUI, Chakra, Ant Design, shadcn/ui, Radix, Headless UI o similares). Los iconos salen solo de Tabler Icons.

**Cómo se comprueba:** el cambio no añade al proyecto ninguna librería de componentes (se revisa `package.json`). Los archivos de `src/components` solo importan de React, de Tabler Icons y del propio proyecto.

#### Dónde se comprueba cada principio

| Principio | Revisando el código | Mirándolo en Storybook |
|---|---|---|
| 1. Todo valor visual sale de un token | **Sí.** Se buscan valores a mano, valores de fábrica y tokens primitivos en `src/components` y `src/screens` | No: un valor a mano y un token pueden verse igual |
| 2. Las pantallas se montan con componentes de Stead DS | **Sí.** Se buscan etiquetas HTML, clases de fondo, borde, radio y sombra, y `className` en los componentes de `src/screens` | **Sí, el uso.** Cada componente se usa para lo que dice su página Docs |
| 3. La misma idea se llama igual en todos los componentes | **Sí, los tokens.** Se comparan en `tokens/tokens.json` | **Sí, las props.** Se comparan en la tabla de la página Docs de cada componente |
| 4. Todo cumple WCAG 2.2 AA | **Sí, las etiquetas.** Se busca que cada campo tenga la suya y cada botón sin texto, su `aria-label` | **Sí, lo demás.** Contraste, teclado, foco, tamaño y color. Las pantallas se miran en su dirección |
| 5. Cada componente se construye desde cero, con nuestra tecnología | **Sí.** Se revisan `package.json` y las importaciones de `src/components` | No: no se ve de dónde sale una pieza |

### Documentación

Un componente no está terminado hasta que está documentado.

**Cómo se comprueba:** su página Docs de Storybook dice para qué se usa, tiene historias con todas sus variantes, tamaños y estados, y una fila en [`docs/componentes.md`](../componentes.md).

### Lista de comprobación para cada PR

Estos principios se comprueban **a mano, en cada PR**, con esta lista. Quien abre la PR la copia en la descripción. Quien revisa comprueba que es verdad.

```markdown
- [ ] 1. Todos los valores visuales salen de un token: no hay hex, px, valores entre corchetes, valores de fábrica de Tailwind ni tokens primitivos.
- [ ] 2. Las pantallas no tienen botones ni campos HTML, ni fondos, bordes, radios o sombras propios, ni pasan className a los componentes. Cada componente se usa para lo que dice su página Docs. Cada componente nuevo enlaza el visto bueno de Ana.
- [ ] 3. Cada prop y cada token nuevos están descritos en una frase, y ningún otro nombre significa lo mismo.
- [ ] 4. Cumple los seis puntos de WCAG 2.2 AA: contrastes nuevos indicados y cambio recorrido con el teclado.
- [ ] 5. No se añade ninguna librería de componentes, y los componentes solo importan de React, Tabler Icons y el proyecto.
- [ ] Documentación: cada componente nuevo o cambiado explica para qué se usa y tiene sus historias de Storybook y su fila en docs/componentes.md.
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
  1. Completar `tokens/tokens.json` con los tokens de Stead DS: primitivos y semánticos de color, espaciado, radios, texto, sombras, iconos y tiempos. Hasta que esté completo, el principio 1 no se puede cumplir del todo.
  2. Migrar Button, Input, Card y Badge a esos tokens.
  3. Unificar el foco, que tiene una separación distinta en Button y en Input, y decidir qué rojo significa peligro: Badge usa otro que Button e Input.
  4. Decidir si se cambian los nombres que no siguen el vocabulario común, como `iconLeft` y `padding`, y cómo hacerlo sin romper lo que ya los usa.
  5. Revisar los cuatro componentes con WCAG 2.2 AA. De momento solo se ha medido el contraste del texto de Badge.
  6. Explicar para qué se usa cada componente en su página Docs. Hoy Badge, Card e Input no tienen descripción, y la de Button solo habla de su forma.
- **La pantalla [`src/screens/antes.tsx`](../../src/screens/antes.tsx) se queda como está.** Es la prueba sin reglas y sirve de ejemplo de lo que este ADR quiere evitar. Es la única excepción a los principios y no se usa como modelo.
- **Habrá más paradas al principio.** Con el principio 2, una pantalla puede quedarse bloqueada hasta que exista la pieza que falta. La pantalla «antes» ya señala las primeras candidatas: cabecera de pantalla, mensaje, lista de sugerencias y barra para escribir.
- **La revisión es manual.** Depende de que quien revisa recorra la lista con cuidado, y algún color de la paleta se puede pasar por alto. Si ocurre a menudo, se valorará añadir comprobaciones automáticas en otro ADR.
- **El producto es grande.** Stead DS cubre toda la app, así que falta decidir en qué orden se construye.
- **Ampliar el alcance requiere un ADR nuevo.** Añadir gráficas, modo oscuro, otra marca u otra plataforma no se decide sobre la marcha: se propone en un nuevo ADR que actualice o sustituya a este. Hasta que haya gráficas, el panel no enseña bien cómo evoluciona una métrica.
