import { useSyncExternalStore, type ComponentType } from 'react'
import { SteadPage } from './SteadPage.tsx'
import { TailwindPage } from './TailwindPage.tsx'

type Page = { path: string; name: string; Component: ComponentType }

// Cada archivo de src/screens/ aparece solo en el menú.
// antes.tsx se abre en #/antes. La pantalla tiene que ser su «export default».
const screens = import.meta.glob<ComponentType>('./screens/*.tsx', {
  eager: true,
  import: 'default',
})

// Se abre desde el nombre del design system, a la izquierda del menú.
const home: Page = { path: '#/', name: 'Stead DS', Component: SteadPage }

const pages: Page[] = [
  { path: '#/tailwind', name: 'Tailwind', Component: TailwindPage },
  ...Object.entries(screens).map(([file, Component]) => {
    const id = file.replace('./screens/', '').replace('.tsx', '')
    return { path: `#/${id}`, name: id, Component }
  }),
]

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const page =
    hash === '' || hash === '#/'
      ? home
      : pages.find(({ path }) => path === hash)

  return (
    <div className="flex h-dvh flex-col">
      <header className="shrink-0 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-1 px-2 py-2 sm:px-4">
          <a
            href={home.path}
            aria-current={page === home ? 'page' : undefined}
            className="shrink-0 rounded-full px-4 py-2 font-semibold text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700 aria-[current=page]:bg-teal-50 aria-[current=page]:text-teal-800"
          >
            {home.name}
          </a>
          <nav
            aria-label="Pantallas"
            className="flex min-w-0 gap-1 overflow-x-auto"
          >
            {pages.map(({ path, name }) => (
              <a
                key={path}
                href={path}
                aria-current={path === page?.path ? 'page' : undefined}
                className="rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700 aria-[current=page]:bg-teal-50 aria-[current=page]:text-teal-800"
              >
                {name}
              </a>
            ))}
          </nav>
        </div>
      </header>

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
