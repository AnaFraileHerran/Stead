# Estado de los componentes

Una fila por componente de `src/components/`. Cuando crees un componente nuevo, añade aquí su fila.

- **Storybook:** el componente tiene su página en Storybook.
- **Solo tokens:** todos sus valores visuales salen de sus tokens de componente (`component.*` en `tokens/tokens.json`), sin colores de la paleta ni medidas de las escalas de Tailwind. Es el principio 1 del ADR-001. ✅ si se cumple del todo; ❌ si aún queda algún valor sin token, y la última columna dice cuál.
- **Accesibilidad:** ✅ si el componente pasa las cuatro reglas de [accesibilidad.md](https://github.com/AnaFraileHerran/Stead/blob/main/docs/accesibilidad.md): contraste, navegación por teclado, nombre accesible y lectura con lector de pantalla. Escuchar cada pantalla con VoiceOver se comprueba aparte y está pendiente.
- **Contrato:** ✅ si el componente tiene su contrato en `contracts/` y cumple el [esquema](https://github.com/AnaFraileHerran/Stead/blob/main/contracts/contract.schema.json).

| Componente | Storybook | Accesibilidad | Contrato | Solo tokens | Lo que aún no tiene token |
|---|---|---|---|---|---|
| Badge | ✅ | ✅ | ✅ | ❌ | El grosor del trazo de los iconos (2, el que trae Tabler). |
| Button | ✅ | ✅ | ✅ | ❌ | El grosor del trazo de los iconos (2, el que trae Tabler). |
| Card | ✅ | ✅ | ✅ | ❌ | El grosor del trazo de los iconos (2, el que trae Tabler). |
| Dialog | ✅ | ✅ | ✅ | ❌ | El grosor del trazo de los iconos (2, el que trae Tabler). |
| Input | ✅ | ✅ | ✅ | ❌ | El grosor del trazo de los iconos (2, el que trae Tabler). |
| Textarea | ✅ | ✅ | ✅ | ❌ | El grosor del trazo de los iconos (2, el que trae Tabler). |
| Toast | ✅ | ✅ | ✅ | ❌ | El grosor del trazo de los iconos (2, el que trae Tabler). |

Todo lo demás (colores, espacios, alturas, tamaños de icono, bordes, radios, texto y sombras) ya usa las clases de sus tokens de componente. La tabla de clases está en [tokens.md](https://github.com/AnaFraileHerran/Stead/blob/main/docs/tokens.md).
