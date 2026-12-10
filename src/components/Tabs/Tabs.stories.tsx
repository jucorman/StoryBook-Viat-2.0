import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Tabs, TabPreview } from './Tabs';
import { StateGrid } from '../../docs/StateGrid';

const meta = {
  title: 'Moléculas/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Perfil de acceso',
    items: [
      { value: 'lectura', label: 'Lectura' },
      { value: 'supervisor', label: 'Supervisor' },
      { value: 'admin', label: 'Administrador', disabled: true },
    ],
    onChange: fn(),
  },
  argTypes: { items: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Pestañas con indicador naranja de 2px bajo la activa · Figma **Tab** (105:36).\n\nPatrón ARIA *tablist*: solo la pestaña activa recibe Tab; ←/→ se mueven entre pestañas y las activan, Inicio/Fin van a los extremos. Si los ítems traen `content`, se renderizan los paneles (`role="tabpanel"`).',
      },
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ConPaneles: Story = {
  name: 'Con paneles',
  args: {
    items: [
      { value: 'equipos', label: 'Equipos', content: <p className="t-body-sm-regular">12 equipos en terreno.</p> },
      { value: 'eventos', label: 'Eventos', content: <p className="t-body-sm-regular">3 eventos activos.</p> },
      { value: 'historial', label: 'Historial', content: <p className="t-body-sm-regular">Sin cambios en las últimas 24 h.</p> },
    ],
  },
};

export const MatrizDeEstados: Story = {
  name: 'Matriz de estados',
  parameters: { controls: { disable: true } },
  render: () => (
    <StateGrid
      columns={['Default', 'Hover', 'Active', 'Focus', 'Disabled']}
      rows={['Tab']}
      render={(_, s) => (
        <TabPreview
          label={s === 'Active' ? 'Lectura' : s === 'Disabled' ? 'Administrador' : 'Supervisor'}
          state={s.toLowerCase() as 'default'}
        />
      )}
    />
  ),
};
