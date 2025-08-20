import type { Preview } from '@storybook/react'
import '../src/styles/tailwind.css'
import '../src/styles/theme.css'

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#0b0f14' }
      ]
    },
    layout: 'centered',
    controls: { expanded: true }
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: ['light', 'dark']
      }
    }
  }
}

export default preview
