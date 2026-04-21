import type { Preview } from '@storybook/react-vite'
import { StylesDecorator } from '../src/shared/config/storybook/StylesDecorator/StylesDecorator'
//import { RouterDecorator } from '../src/shared/config/storybook/RouterDecorator/RouterDecorator'
// добавить декоратор при тесте страниц
import '../src/app/styles/index.scss'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
  decorators: [
    StylesDecorator,
    // RouterDecorator,
  ]
}

export default preview
