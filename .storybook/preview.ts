import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
  // Crea para cada componente una página «Docs» con sus historias y sus props.
  tags: ['autodocs'],
}

export default preview
