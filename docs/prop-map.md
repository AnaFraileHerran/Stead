# Mapa de props

Cómo se llama cada prop (cada opción de un componente) en Stead DS, en el código y en Figma. La misma idea se llama igual en todos los componentes: es el principio 3 del [ADR-001](adr/001-alcance.md).

Se usa siempre el nombre de la columna «Correcto». Los de «Prohibido» significan lo mismo y no se usan.

## 1. Vocabulario

| Correcto | Prohibido | Notas |
|---|---|---|
| `variant` | `kind`, `appearance`, `color` | La versión del componente. Sus valores están en la sección 2. No es `type`, que es un atributo de HTML. |
| `size` | `padding`, `scale`, `dimension` | La talla: `sm`, `md` o `lg`. |
| `isLoading` | `loading`, `busy`, `pending` | `true` mientras se espera una respuesta. |
| `disabled` | `isDisabled`, `inactive` | Se llama como en HTML, sin `is`. |
| `invalid` | `isInvalid`, `hasError`, `error` | `true` si el dato no es válido. Solo marca el campo: el texto va en `errorMessage`, que ya lo marca por sí solo. |
| `errorMessage` | `error`, `errorText`, `helperText` | El texto que explica el error y cómo arreglarlo. |
| `onClick` | `onPress`, `onTap`, `handleClick` | Lo que pasa al pulsar. |
| `onClose` | `onDismiss`, `onHide`, `handleClose` | Lo que pasa al cerrar algo que está abierto, como un Dialog o un Toast. |
| `onSubmit` | `onSend`, `onSave`, `handleSubmit` | Lo que pasa al enviar un formulario. |
| `onChange` | `onValueChange`, `onUpdate`, `handleChange` | Lo que pasa cuando cambia el valor de un campo. |
| `open` | `isOpen`, `visible`, `show` | `true` si está abierto. Se llama como en HTML, sin `is`. Lo decide la pantalla. |
| `label` | `labelText`, `fieldName`, `caption` | El nombre de un campo, siempre a la vista. En un botón o una etiqueta, el texto es `children`. |
| `children` | `text`, `content`, `buttonText` | Lo que va dentro del componente, como el texto de un botón. |
| `iconStart` | `iconPosition`, `leftIcon`, `startIcon`, `iconLeft`, `icon` | El icono delante del texto. |
| `iconEnd` | `iconPosition`, `rightIcon`, `endIcon`, `iconRight` | El icono detrás del texto. |
| `fullWidth` | `isFullWidth`, `block` | `true` para ocupar todo el ancho disponible. |
| `hint` | `helpText`, `helperText` | La ayuda debajo de un campo. |
| `description` | `subtitle`, `subheading` | El texto corto debajo de un título. |
| `headingLevel` | `level`, `titleLevel` | El nivel de encabezado de un título: de 2 a 6. |
| `aside` | `trailing`, `extra` | Un hueco al lado del título, para una pieza pequeña como un Badge. |
| `footer` | `actions`, `bottom` | Un hueco al final, para las acciones. |

## 2. Valores de variant

| Correcto | Prohibido | Notas |
|---|---|---|
| `primary` | `brand`, `main`, `default` | La acción principal. Usa los tokens del rol `brand`. |
| `secondary` | `outline`, `alternative` | Una acción de apoyo. Usa los tokens del rol `neutral`, pero no se llama así: `neutral` es para etiquetas de estado y avisos. |
| `ghost` | `text`, `link`, `tertiary` | La acción menos importante, sin fondo. El texto y el icono usan los tokens del rol `brand`; el fondo, al pasar el ratón o pulsar, los del rol `neutral`. |
| `error` | `danger`, `destructive`, `critical` | Una acción que borra o anula, o un estado que ha ido mal. Usa los tokens del rol `error`. |
| `neutral` | `default`, `gray` | Un estado sin carga positiva ni negativa. Usa los tokens del rol `neutral`. Solo en etiquetas de estado y avisos: en un botón es `secondary`. |
| `info` | `information`, `notice` | Un estado informativo. Usa los tokens del rol `info`. |
| `success` | `positive`, `ok` | Un estado que ha ido bien. Usa los tokens del rol `success`. |
| `warning` | `caution`, `alert` | Un estado que pide atención. Usa los tokens del rol `warning`. |
| `outlined` | `bordered`, `border` | Una superficie con borde. Usa los tokens del rol `neutral`. |
| `elevated` | `raised`, `shadow` | Una superficie con sombra. Usa los tokens del rol `neutral`, con el modificador `raised`, y el de sombra `elevation`. |
| `subtle` | `filled`, `soft` | Una superficie con un fondo suave. Usa los tokens del rol `neutral`, con el modificador `subtle`. |

Cada componente usa solo los valores que tienen sentido para él: en un botón, la importancia de la acción; en una etiqueta o un aviso, el estado que comunica; en una tarjeta, cómo se separa del fondo.

## 3. Excepciones

### Los atributos de HTML no se renombran

Si una prop es un atributo o un evento de HTML, conserva su nombre y su significado. No se cambia (`isDisabled` en lugar de `disabled`) ni se usa ese nombre para otra cosa.

| Atributos de HTML | Notas |
|---|---|
| `type`, `name`, `value`, `defaultValue`, `placeholder`, `id`, `title`, `href`, `target`, `rel`, `form` | Se pasan tal cual al elemento de HTML. |
| `disabled`, `required`, `readOnly`, `checked`, `autoFocus`, `open` | Son de sí o no. Se escriben así, sin `is` delante. |
| `autoComplete`, `inputMode`, `min`, `max`, `step`, `maxLength`, `pattern` | Los de los campos de formulario. |
| `onClick`, `onChange`, `onSubmit`, `onFocus`, `onBlur`, `onKeyDown`, `onClose` | Los eventos: lo que pasa al pulsar, escribir, enviar, cerrar… |
| `aria-*`, `role`, `tabIndex` | Los de accesibilidad. Por ejemplo, `aria-label` en un botón de solo icono. |
| `className` | Se acepta, pero las pantallas no la usan para cambiar el aspecto de un componente (principio 2 del ADR-001). |

**Las dos excepciones a esta regla.** Estos nombres significan otra cosa en Stead DS y sustituyen al atributo de HTML:

- `size`, en Input y Textarea, es la talla (`sm`, `md` o `lg`), como en el resto de componentes. En HTML es el ancho del campo.
- `title`, en Card y Dialog, es el título a la vista. En HTML es el texto que sale al dejar el ratón encima.

### Los iconos en Figma

Un icono que se puede quitar lleva dos propiedades:

| Propiedad en Figma | Tipo | Qué hace |
|---|---|---|
| `iconStart` | Cambio de instancia (*instance swap*) | Elige qué icono se ve |
| `iconStart.` | Booleana | Muestra u oculta el icono |

La booleana se llama igual que el icono, con un punto al final. Con `iconEnd` es igual: `iconEnd.`. En el código no hace falta: si no se pasa `iconStart`, no hay icono.
