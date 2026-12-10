import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Link } from './Link';
import { StateGrid } from '../../docs/StateGrid';

const meta = {
  title: 'Átomos/Enlace',
  component: Link,
  tags: ['autodocs'],
  args: { children: 'Bloquear calle completa', onClick: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'Acción secundaria en texto, sin botón · Figma **Enlace** (1395:38).\n\nEl texto es siempre un verbo: «Bloquear calle completa», «Volver a Z4–Z12». Hover con fondo suave (`color/card/bg-hover`); foco con anillo de 2px. Con `href` se renderiza como `<a>`; sin `href`, como `<button>`.',
      },
    },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ComoAncla: Story = { name: 'Como enlace (href)', args: { href: '#', children: 'Volver a Z4–Z12' } };

export const MatrizDeEstados: Story = {
  name: 'Matriz de estados',
  parameters: { controls: { disable: true } },
  render: () => (
    <StateGrid
      columns={['Default', 'Hover', 'Focus']}
      rows={['Enlace']}
      render={(_, state) => <Link data-state={state.toLowerCase()}>Bloquear calle completa</Link>}
    />
  ),
};
