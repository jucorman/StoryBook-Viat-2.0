import type { Preview, Decorator } from '@storybook/react';
import { useEffect } from 'react';
import '../src/styles/global.css';

/** Aplica el modo Light/Dark de Figma (colección «Color») vía data-theme. */
const withTheme: Decorator = (Story, context) => {
  const theme = (context.globals.theme as string) || 'light';
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  return <Story />;
};

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Tema (modo de la colección Color)',
      toolbar: {
        title: 'Tema',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [withTheme],
  parameters: {
    backgrounds: { disable: true },
    layout: 'centered',
    controls: { expanded: true, sort: 'requiredFirst' },
    options: {
      storySort: {
        order: ['Introducción', 'Foundations', ['Color', 'Tipografía', 'Espaciado y radios', 'Elevación', 'Motion', 'Iconos'], 'Átomos', 'Moléculas', 'Organismos'],
      },
    },
  },
};

export default preview;
