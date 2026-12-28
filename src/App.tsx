import { useSyncExternalStore, type ComponentType } from 'react'
import { TailwindPage } from './TailwindPage.tsx'

type Page = { path: string; name: string; Component: ComponentType }

// Cada archivo de src/screens/ aparece solo en el menú.
// antes.tsx se abre en #/antes. La pantalla tiene que ser su «export default».
const screens = import.meta.glob<ComponentType>('./screens/*.tsx', {
  eager: true,
  import: 'default',
})

const pages: Page[] = [
  { path: '#/tailwind', name: 'Tailwind', Component: TailwindPage },
  ...Object.entries(screens).map(([file, Component]) => {
    const id = file.replace('./screens/', '').replace('.tsx', '')
    const name = id.replaceAll('-', ' ')
    return {
      path: `#/${id}`,
      name: name.charAt(0).toUpperCase() + name.slice(1),
      Component,
    }
  }),
]

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  // Sin dirección, se abre la primera página.
  const page =
    hash === '' || hash === '#/'
      ? pages[0]
      : pages.find(({ path }) => path === hash)

  return (
    <div className="flex h-dvh flex-col">
      <nav
        aria-label="Pantallas"
        className="flex shrink-0 gap-1 overflow-x-auto border-b border-slate-200 bg-white p-2"
      >
        {pages.map(({ path, name }) => (
          <a
            key={path}
            href={path}
            aria-current={path === page?.path ? 'page' : undefined}
            className="rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700 aria-[current=page]:bg-teal-50 aria-[current=page]:text-teal-800"
          >
            {name}
          </a>
        ))}
      </nav>

      <div key={hash} className="min-h-0 flex-1 overflow-y-auto">
        {page ? (
          <page.Component />
        ) : (
          <p className="p-6 text-slate-800">
            Esta pantalla no existe. Elige una en el menú.
          </p>
        )}
      </div>
    </div>
  )
}

export default App
