# Accesibilidad en Stead DS

La accesibilidad engloba muchos criterios, que hacen que una interfaz se pueda usar sea cual sea la forma de acceder a ella. Stead DS cubre estos cuatro: **contraste**, **navegación por teclado**, **nombre accesible** y **lectura con lector de pantalla**. Al final hay una [tabla con los que no cubre esta guía](#qué-no-se-cubre).

Cada regla tiene un ejemplo correcto (✅), uno incorrecto (❌) y una lista para comprobarla en cada componente y en cada pantalla.

> **WCAG 2.2** son las pautas internacionales de accesibilidad web. Tienen tres niveles: A, AA y AAA. Stead DS se compromete con el **AA**, el que suelen pedir las normas legales (ver el [ADR-001](adr/001-alcance.md)).

## 1. Contraste

El contraste mide cuánto se distingue un color del que tiene detrás. Va de 1:1 (son el mismo color) a 21:1 (negro sobre blanco). Si es bajo, quien ve poco o mira el móvil al sol no puede leer.

| Qué | Contraste mínimo |
|---|---|
| Texto | **4,5:1** con su fondo |
| Iconos con significado, bordes de los campos y anillo de foco | **3:1** con lo que tienen al lado |

El texto grande (24 px, o unos 18,7 px en negrita) puede bajar a 3:1. Lo desactivado y lo puramente decorativo no tienen mínimo.

**✅ Correcto:** «Cada 8 horas» usa el color de texto secundario (`color.text.neutral.subtle.default`) sobre blanco: **7,58:1**. El borde del campo usa `color.border.neutral.strong.default`: **4,76:1**.

```tsx
<p className="text-text-neutral-subtle">Cada 8 horas</p>
<input className="border-width-default border-border-neutral-strong" />
```

**❌ Incorrecto:** «Cada 8 horas» en `slate.400` se queda en **2,63:1**: parece más elegante, pero hay quien no podrá leer cada cuánto toma su medicación. Un campo con el borde en `slate.200`, que es el borde decorativo de las tarjetas, se queda en **1,23:1** y casi no se ve dónde está.

```tsx
<p className="text-slate-400">Cada 8 horas</p>
<input className="border border-slate-200" />
```

**Checklist**

- [ ] El texto llega a 4,5:1 con su fondo (3:1 si es grande), también el texto de ejemplo de los campos y los mensajes de error.
- [ ] Los iconos con significado llegan a 3:1.
- [ ] El borde de los campos llega a 3:1.
- [ ] El anillo de foco llega a 3:1.
- [ ] Se ha medido en todos los estados: normal, al pasar el ratón, al pulsar y con error.
- [ ] Los colores salen de los tokens semánticos. La página *Fundamentos/Semánticos* de Storybook enseña el contraste de cada uno.
- [ ] Si se combina un color con un fondo que no aparece en *Fundamentos/Semánticos*, se ha medido con un comprobador de contraste.

## 2. Navegación por teclado

Hay personas que no usan ratón. Todo lo que se puede hacer con el ratón se tiene que poder hacer con el teclado:

| Tecla | Qué hace |
|---|---|
| **Tab** | Pasa al siguiente elemento. Con Mayús, vuelve al anterior |
| **Enter** | Pulsa un botón o abre un enlace |
| **Espacio** | Pulsa un botón o marca una casilla |
| **Esc** | Cierra lo que se ha abierto encima, como un menú o una ventana |

El orden es lógico: el mismo en el que se lee la pantalla.

El **foco** es la marca que enseña en qué elemento estás. Se ve siempre y es un **anillo doble**: uno de color y otro blanco por fuera. Sobre un fondo claro se ve el de color; sobre uno oscuro, el blanco. Para que uno de los dos llegue siempre a 3:1, sea cual sea el fondo, los dos anillos tienen que contrastar entre sí al menos **9:1**.

**✅ Correcto:** con Tab llegas a «Marcar toma», ves el anillo doble alrededor y con Enter o Espacio marcas la toma.

**❌ Incorrecto:** una tarjeta que se abre al hacer clic, pero a la que no se llega con Tab. O un botón al que se le ha quitado el anillo porque «queda feo»: quien usa el teclado ya no sabe dónde está.

**Checklist**

- [ ] Se llega con Tab a todo lo que se puede usar.
- [ ] El orden sigue el de lectura.
- [ ] Los botones funcionan con Enter y con Espacio.
- [ ] Lo que se abre encima se cierra con Esc, y el foco vuelve a donde estaba.
- [ ] El foco se ve en cada parada, con el anillo doble.
- [ ] El foco no se queda atrapado en ningún sitio.

## 3. Nombre accesible

Un lector de pantalla es un programa que lee la pantalla en voz alta. Para anunciar un botón o un campo necesita su nombre. Cada componente interactivo tiene uno, que sale de uno de estos tres sitios:

| De dónde sale | Cuándo se usa |
|---|---|
| **Su texto** | En botones y enlaces con texto. Es la mejor opción |
| **Su label** (la etiqueta del campo) | En los campos |
| **Un `aria-label`** (un nombre que no se ve, pero se lee) | Solo si no hay texto, como en un botón que es solo un icono |

**✅ Correcto:** un botón con solo una papelera y `aria-label="Borrar receta"`. Se oye «Borrar receta, botón».

**❌ Incorrecto:** el mismo botón sin `aria-label`. Se oye «botón», y nadie sabe que borra una receta. Tampoco vale un campo que solo tiene texto de ejemplo: desaparece al escribir y no sustituye al label.

**Checklist**

- [ ] Cada botón y enlace tiene texto o, si es solo un icono, un `aria-label`.
- [ ] Cada campo tiene su label a la vista.
- [ ] El nombre dice qué hace («Borrar receta»), no qué se ve («Papelera»).
- [ ] Si hay texto a la vista, el nombre lo incluye tal cual.

## 4. Lectura con lector de pantalla

Quien usa un lector de pantalla no ve los tamaños ni la composición. Se orienta con los encabezados, como con el índice de un libro, y conoce las imágenes por su texto alternativo.

- **Los encabezados van en orden:** h1 para el título de la pantalla, h2 para las secciones y h3 para lo que va dentro. El nivel se elige por el orden, no por el tamaño de la letra.
- **Los iconos e imágenes con significado tienen texto alternativo:** una frase que dice lo mismo que la imagen.
- **Los decorativos se ocultan** al lector, con `aria-hidden="true"` en los iconos y `alt=""` en las imágenes. Un icono junto a un texto que ya lo dice es decorativo.

**✅ Correcto:** «Tu medicación» (h1), «Hoy» (h2), «Ibuprofeno» (h3). El icono de la pastilla está oculto, porque el nombre ya está escrito.

**❌ Incorrecto:** pasar de «Tu medicación» (h1) a «Ibuprofeno» (h3) porque ese tamaño queda mejor: parece que falta una sección. O un icono de aviso, sin texto al lado ni alternativo, que indica que una receta caduca: quien no lo ve no se entera.

**Checklist**

- [ ] Hay un solo h1 por pantalla.
- [ ] No se salta ningún nivel de encabezado.
- [ ] Cada icono o imagen con significado tiene texto alternativo.
- [ ] Los iconos e imágenes decorativos están ocultos.
- [ ] Se ha escuchado la pantalla con un lector (VoiceOver, en Mac) y se entiende sin mirarla.

## Qué no se cubre

Estos criterios también son accesibilidad, pero no están entre las cuatro reglas de esta guía. Eso no quita lo que pide el [ADR-001](adr/001-alcance.md): todo cumple WCAG 2.2 AA, y la zona táctil mínima y no depender solo del color se siguen comprobando en cada PR.

| Criterio | Qué es |
|---|---|
| **Zona táctil mínima** | Lo que se pulsa mide al menos 24 × 24 px o tiene espacio libre alrededor. Así se acierta con el dedo, también si tiembla la mano |
| **No depender solo del color** | Un error, un aviso o un estado se indica también con un texto o un icono, como la etiqueta «Olvidada». Hay personas que no distinguen algunos colores |
| **Texto ampliable al 200 %** | Al ampliar el texto al doble se puede leer y usar todo: nada se corta ni tapa a otra cosa, como el nombre de un medicamento |
| **Pantallas estrechas sin scroll horizontal** | A 320 px de ancho, como en un móvil pequeño o con la pantalla muy ampliada, el contenido se recoloca y no hay que moverse hacia los lados |
| **Movimiento reducido** | Si la persona ha pedido menos movimiento en su dispositivo, las animaciones se quitan o se suavizan. A algunas personas el movimiento les marea |
| **Tiempo suficiente** | Si algo caduca, como la sesión mientras se rellena un formulario, se avisa antes y se puede pedir más tiempo |
| **Subtítulos y transcripciones** | Los vídeos, como una clase de yoga, tienen subtítulos, y los audios, su transcripción en texto |
| **Idioma de la página** | La página indica en qué idioma está (`lang="es"`), para que el lector de pantalla la pronuncie bien |
| **Lenguaje sencillo** | Las frases son cortas, las palabras son conocidas y los términos médicos se explican |
| **Sin destellos** | Nada parpadea más de tres veces por segundo, porque puede provocar crisis epilépticas |
| **Ayuda con los errores** | Se dice qué ha fallado y cómo arreglarlo. Lo importante, como borrar una receta, se confirma antes o se puede deshacer |
