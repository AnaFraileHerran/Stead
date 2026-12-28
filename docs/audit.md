# Auditoría del design system

Foto de los componentes de `src/components` a 28 de diciembre de 2026, sobre el commit `a2b9b05`. Solo describe lo que hay: no cambia ningún componente.

**En resumen**

- Hay cuatro componentes: Badge, Button, Card e Input.
- Todavía no hay tokens propios. Los componentes usan directamente los valores de fábrica de Tailwind.
- No hay ningún color hex ni medida en `px` escrita a mano. Sí hay **55 usos de colores de Tailwind**, con 28 colores distintos, y **8 tamaños de icono** puestos como número.
- Lo que más despista por el nombre: el icono se llama `icon` o `iconLeft` según el componente, y Card usa `padding` donde los demás usan `size`.

## 1. Inventario de componentes

El valor por defecto va en **negrita**.

| Componente | Variantes (`variant`) | Tamaños | Otras props propias |
|---|---|---|---|
| Badge | **`neutral`**, `info`, `success`, `warning`, `danger` | `size`: **`sm`**, `md` | `icon` |
| Button | **`primary`**, `secondary`, `ghost`, `danger` | `size`: `sm`, **`md`**, `lg` | `iconLeft`, `iconRight`, `loading`, `fullWidth` |
| Card | **`outlined`**, `elevated`, `subtle` | `padding`: `sm`, **`md`**, `lg` | `title`, `description`, `icon`, `aside`, `footer` |
| Input | No tiene | `size`: `sm`, **`md`**, `lg` | `label` (obligatoria), `hint`, `error`, `icon` |

Todos aceptan también las props normales de su elemento HTML, como `id` u `onClick`. Card e Input tienen una excepción cada uno: Card cambia el `title` de HTML por el suyo, e Input cambia el `size`.

**Estados que cubre el código**

| Componente | Estados |
|---|---|
| Badge | Ninguno: no es interactivo |
| Button | Hover, pulsado, foco, desactivado y cargando |
| Card | Ninguno: no es interactiva |
| Input | Foco, error y desactivado |

## 2. Colores, espaciados y radios de Tailwind

Los píxeles suponen el tamaño de letra normal del navegador (16 px).

### Colores

| Componente | Familias y tonos |
|---|---|
| Badge | `slate` 50, 200, 700 · `sky` 50, 200, 800 · `green` 50, 200, 800 · `amber` 50, 200, 900 · `red` 50, 200, 900 |
| Button | `teal` 50, 100, 700, 800, 900 · `red` 700, 800, 900 · `slate` 50, 100, 500, 800 · `white` |
| Card | `slate` 100, 200, 600, 800, 900 · `teal` 50, 700 · `white` |
| Input | `slate` 100, 500, 600, 800, 900 · `red` 700 · `teal` 700 · `white` |

### Espaciados y medidas

| Componente | Dónde | Clases |
|---|---|---|
| Badge | `sm` | `gap-1` (4 px), `px-2` (8 px), `py-0.5` (2 px) |
| Badge | `md` | `gap-1.5` (6 px), `px-2.5` (10 px), `py-1` (4 px) |
| Button | `sm` | `h-8` (32 px), `gap-1.5` (6 px), `px-3` (12 px) |
| Button | `md` | `h-10` (40 px), `gap-2` (8 px), `px-4` (16 px) |
| Button | `lg` | `h-12` (48 px), `gap-2` (8 px), `px-6` (24 px) |
| Card | `padding` `sm` / `md` / `lg` | `p-4` (16 px) / `p-5` (20 px) / `p-6` (24 px) |
| Card | Entre bloques | `gap-4` (16 px) |
| Card | Cabecera | `gap-3` (12 px) |
| Card | Caja del icono | `size-10` (40 px) |
| Card | Pie | `gap-2` (8 px), `mt-auto` |
| Input | `sm` / `md` / `lg` | `h-8` (32 px) / `h-10` (40 px) / `h-12` (48 px) |
| Input | Entre etiqueta, campo y mensaje | `gap-1.5` (6 px) |
| Input | Lados del campo | `pl-3` y `pr-3` (12 px); con icono, `pl-10` (40 px) |
| Input | Posición del icono | `left-3` (12 px), `top-1/2`, `-translate-y-1/2` |
| Input | Mensaje de error | `gap-1.5` (6 px), `mt-0.5` (2 px) en el icono |

### Radios

| Componente | Clase | Valor |
|---|---|---|
| Badge | `rounded-full` | Extremos totalmente redondos |
| Button | `rounded-full` | Extremos totalmente redondos |
| Card | `rounded-xl` | 12 px |
| Card, caja del icono | `rounded-lg` | 8 px |
| Input | `rounded-lg` | 8 px |

## 3. Valores escritos a mano dentro de los componentes

### Hex

Ninguno.

### Píxeles

No hay ninguna medida con `px` ni valores entre corchetes como `w-[37px]`. Los tamaños de icono sí están puestos como número, y Tabler los interpreta como píxeles:

| Archivo y línea | Valor | Para qué |
|---|---|---|
| `src/components/Badge.tsx:17` | `sm: 14`, `md: 16` | Icono |
| `src/components/Button.tsx:18` | `sm: 16`, `md: 18`, `lg: 20` | Iconos y carga |
| `src/components/Card.tsx:51` | `22` | Icono del título |
| `src/components/Input.tsx:53` | `18` | Icono del campo, igual en los tres tamaños |
| `src/components/Input.tsx:75` | `16` | Icono del error |

### Colores de Tailwind

**Badge**

| Archivo y línea | Colores |
|---|---|
| `src/components/Badge.tsx:5` | `border-slate-200`, `bg-slate-50`, `text-slate-700` |
| `src/components/Badge.tsx:6` | `border-sky-200`, `bg-sky-50`, `text-sky-800` |
| `src/components/Badge.tsx:7` | `border-green-200`, `bg-green-50`, `text-green-800` |
| `src/components/Badge.tsx:8` | `border-amber-200`, `bg-amber-50`, `text-amber-900` |
| `src/components/Badge.tsx:9` | `border-red-200`, `bg-red-50`, `text-red-900` |

**Button**

| Archivo y línea | Colores |
|---|---|
| `src/components/Button.tsx:5` | `bg-teal-700`, `text-white`, `hover:bg-teal-800`, `active:bg-teal-900` |
| `src/components/Button.tsx:7` | `border-slate-500`, `bg-white`, `text-slate-800`, `hover:bg-slate-50`, `active:bg-slate-100` |
| `src/components/Button.tsx:8` | `text-teal-800`, `hover:bg-teal-50`, `active:bg-teal-100` |
| `src/components/Button.tsx:9` | `bg-red-700`, `text-white`, `hover:bg-red-800`, `active:bg-red-900` |
| `src/components/Button.tsx:54` | `focus-visible:outline-teal-700` |

**Card**

| Archivo y línea | Colores |
|---|---|
| `src/components/Card.tsx:5` | `border-slate-200`, `bg-white` |
| `src/components/Card.tsx:6` | `bg-white` |
| `src/components/Card.tsx:7` | `bg-slate-100` |
| `src/components/Card.tsx:44` | `text-slate-800` |
| `src/components/Card.tsx:50` | `bg-teal-50`, `text-teal-700` |
| `src/components/Card.tsx:55` | `text-slate-900` |
| `src/components/Card.tsx:57` | `text-slate-600` |

**Input**

| Archivo y línea | Colores |
|---|---|
| `src/components/Input.tsx:40` | `text-slate-800` |
| `src/components/Input.tsx:43` | `text-red-700` |
| `src/components/Input.tsx:55` | `text-slate-500` |
| `src/components/Input.tsx:63` | `bg-white`, `text-slate-900`, `placeholder:text-slate-500`, `disabled:bg-slate-100`, `disabled:text-slate-500`, `border-red-700`, `focus-visible:outline-red-700`, `border-slate-500`, `focus-visible:outline-teal-700` |
| `src/components/Input.tsx:71` | `text-red-700`, `text-slate-600` |

**Los que más se repiten**, y por tanto los primeros candidatos a token:

| Color | Usos | Componentes |
|---|---|---|
| `white` | 6 | Button, Card, Input |
| `slate-500` | 5 | Button, Input |
| `red-700` | 5 | Button, Input |
| `teal-700` | 4 | Button, Card, Input |

## 4. Nombres que un agente no adivinaría

Un agente que no lea el código probará primero el nombre más habitual en otras librerías.

### Props

| Componente | Nombre real | Lo que probaría | Por qué despista |
|---|---|---|---|
| Button | `iconLeft`, `iconRight` | `icon` | Badge, Card e Input usan `icon` |
| Badge, Button, Card, Input | El icono se pasa sin etiqueta: `icon={IconPill}` | `icon={<IconPill />}` | Se pasa el componente de Tabler, no el icono ya dibujado |
| Card | `padding` | `size` | Los demás usan `size` con los mismos valores |
| Card | `aside` | `action`, `extra`, `badge` | Es el hueco de arriba a la derecha, no una columna lateral |
| Card | `description` | `subtitle` | Va debajo del título; el contenido principal va en `children` |
| Input | `hint` | `helperText`, `description` | Card llama `description` a su texto de apoyo |
| Input | `error` | `error={true}` | Es el texto del mensaje, no un sí o no |
| Button | `loading` | `isLoading` | Además bloquea el botón y sustituye a `iconLeft` |
| Button | `fullWidth` | `block`, `className="w-full"` | Solo existe en Button; Input ya ocupa todo el ancho |

### Variantes y valores

| Componente | Nombre real | Lo que probaría | Por qué despista |
|---|---|---|---|
| Badge, Button | `danger` | `error`, `destructive` | Input llama `error` a lo suyo |
| Badge | `neutral` | `default`, `secondary` | Es el valor por defecto |
| Button | `ghost` | `tertiary`, `text`, `link` | Es el botón sin fondo ni borde |
| Card | `outlined`, `elevated`, `subtle` | `default`, `primary` | Aquí `variant` describe el aspecto; en Badge y Button, lo que comunica o su importancia |
| Badge | `size="sm"` por defecto, sin `lg` | `md` por defecto, con `lg` | Los demás empiezan en `md` y llegan a `lg` |
| Input | No tiene `variant` | `variant="error"` | El error se activa con la prop `error` |

### Comportamientos que el nombre no cuenta

- En Input, `className` va al contenedor, pero el resto de props van al campo.
- En Input, `hint` desaparece cuando hay `error`.
- En Card, `title` y `description` solo admiten texto, y el título siempre es un `h3`.

## 5. Prueba sin reglas

Qué pasa cuando un agente hace una pantalla con estos componentes, pero sin tokens ni reglas que le digan cómo usarlos. La pantalla es `src/screens/antes.tsx`, revisada sobre el commit `ec2bec5`.

| Qué se ha buscado | Resultado |
|---|---|
| Valores escritos a mano | 10: ocho colores de Tailwind, un tamaño de icono y un ancho máximo |
| Componentes copiados en vez de usados | 2: la cabecera de Card y el borde de foco |
| Nombres distintos de los de los componentes | Ninguna prop mal escrita; 3 nombres propios que no coinciden |

### Valores escritos a mano

| Archivo y línea | Valor | Para qué |
|---|---|---|
| `src/screens/antes.tsx:101` | `text-slate-800` | Texto de la pantalla |
| `src/screens/antes.tsx:102` | `border-slate-200` | Línea bajo la cabecera |
| `src/screens/antes.tsx:104` | `bg-teal-50`, `text-teal-700` | Círculo del icono |
| `src/screens/antes.tsx:105` | `size={22}` | Tamaño del icono, en píxeles |
| `src/screens/antes.tsx:108` | `text-slate-900` | Título |
| `src/screens/antes.tsx:109` | `text-slate-600` | Subtítulo |
| `src/screens/antes.tsx:128` | `focus-visible:outline-teal-700` | Borde de foco del historial |
| `src/screens/antes.tsx:160` | `max-w-[85%]` | Ancho máximo de cada mensaje |
| `src/screens/antes.tsx:191` | `border-slate-200` | Línea sobre el campo |

Los ocho usos son de seis colores distintos, y todos están ya escritos a mano dentro de los componentes: la pantalla los repite porque no hay un token que los nombre. `max-w-[85%]` es el único valor inventado, fuera de la escala de Tailwind.

### Componentes copiados en vez de usados

**La cabecera de la pantalla rehace la de Card** (`src/screens/antes.tsx:103-111`): icono en una caja verde, título y subtítulo. Al copiarla a mano, ya se han separado en dos detalles:

| Parte | En la pantalla | En Card | ¿Igual? |
|---|---|---|---|
| Caja del icono | `src/screens/antes.tsx:104`, `rounded-full` | `src/components/Card.tsx:50`, `rounded-lg` | No: círculo frente a esquinas de 8 px |
| Tamaño del icono | `src/screens/antes.tsx:105`, `size={22}` | `src/components/Card.tsx:51`, `size={22}` | Sí |
| Título | `src/screens/antes.tsx:108`, `text-lg` | `src/components/Card.tsx:55`, sin tamaño (16 px) | No: 18 px frente a 16 px |
| Subtítulo | `src/screens/antes.tsx:109`, `text-sm text-slate-600` | `src/components/Card.tsx:57`, `text-sm text-slate-600` | Sí |

Usar Card tal cual tampoco habría servido: su título siempre es un `h3`, y una pantalla necesita un `h1`. Falta una pieza de cabecera.

**El borde de foco del historial** (`src/screens/antes.tsx:128`) repite el de Button (`src/components/Button.tsx:54`) y el de Input (`src/components/Input.tsx:63`), con otra separación.

No hay botones, campos ni tarjetas rehechos a mano: todos son Button, Input y Card.

### Nombres distintos de los de los componentes

Todas las props que se pasan a Button, Card e Input existen y están bien escritas. Lo que no coincide son los nombres que la pantalla usa para sus propios datos:

| Archivo y línea | En la pantalla | En los componentes | Por qué confunde |
|---|---|---|---|
| `src/screens/antes.tsx:23` | `icon` | `iconLeft` en Button | Hay que traducirlo en la línea 146: `iconLeft={icon}` |
| `src/screens/antes.tsx:15` | `text` | `children` en Card y Button | Además cambia de nombre dos veces: a `suggestion` (línea 142) y a `body` (línea 157) |
| `src/screens/antes.tsx:17` | `card` | `Card` es un componente | Aquí `card` son solo datos: icono, título y descripción |

**Límite de esta prueba:** quien hizo la pantalla había leído antes los componentes y esta auditoría. Que las props estén bien no demuestra que un agente sin ese contexto las acertara.
