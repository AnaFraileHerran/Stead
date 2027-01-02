import { expect, userEvent, waitFor } from 'storybook/test'

// Las comprobaciones que comparten las historias «Teclado» de cada componente.
// Siguen la regla de navegación por teclado de docs/accesibilidad.md.

/** Comprueba que se ve el anillo de foco doble: por dentro el token de foco y por fuera el blanco. */
export async function comprobarAnillo(elemento: HTMLElement) {
  // Una caja con los tokens del anillo, para comparar con lo que pinta el navegador.
  const modelo = document.createElement('div')
  modelo.style.cssText =
    'outline: var(--semantic-border-width-focus) solid var(--semantic-color-border-focus-default-default); box-shadow: var(--semantic-elevation-focus)'
  document.body.append(modelo)
  const { outlineColor, outlineWidth, boxShadow } = getComputedStyle(modelo)
  modelo.remove()
  // Si faltara un token, el modelo no tendría anillo y no serviría para comparar.
  await expect(outlineWidth).not.toBe('0px')
  await expect(boxShadow).not.toBe('none')

  // El anillo lo lleva el propio elemento o, en Input, la caja que lo rodea.
  const conAnillo = getComputedStyle(elemento).outlineStyle === 'none' ? elemento.parentElement! : elemento
  // El color cambia con una transición: se espera a que termine.
  await waitFor(() => {
    const estilo = getComputedStyle(conAnillo)
    expect(estilo.outlineStyle).toBe('solid')
    expect(estilo.outlineWidth).toBe(outlineWidth)
    expect(estilo.outlineColor).toBe(outlineColor)
    expect(estilo.boxShadow).toContain(boxShadow)
  })
}

/**
 * Recorre el componente con Tab y comprueba que para en esas partes, en ese orden y en ninguna más,
 * que en cada una se ve el foco y que se puede salir y volver atrás.
 */
export async function recorrerConTab(lienzo: HTMLElement, partes: HTMLElement[]) {
  for (const parte of partes) {
    await userEvent.tab()
    await expect(parte).toHaveFocus()
    await comprobarAnillo(parte)
  }

  await userEvent.tab()
  await expect(lienzo.contains(document.activeElement)).toBe(false)

  if (partes.length) {
    await userEvent.tab({ shift: true })
    await expect(partes.at(-1)).toHaveFocus()
  }
}
