import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Pagination, PageButtonPreview } from './Pagination';
import { Icon } from '../Icon/Icon';
import { StateGrid } from '../../docs/StateGrid';

const meta = {
  title: 'Moléculas/Paginación',
  component: Pagination,
  tags: ['autodocs'],
  args: { page: 1, total: 41, pageSize: 20, onPageChange: () => {} },
  decorators: [(Story) => <div style={{ width: 'min(720px, 90vw)' }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'Resumen de registros + botones de página · Figma **Paginación** (2899:134) y **Botón de página** (2899:130).\n\nLa página activa va en naranja (`color/accent/orange`) con `aria-current="page"`. Anterior/Siguiente se deshabilitan en los extremos (opacidad 40%). Con muchas páginas se colapsan con «…» manteniendo la primera, la última y las vecinas de la actual.',
      },
    },
  },
  render: function Render(args) {
    const [page, setPage] = useState(args.page);
    return <Pagination {...args} page={page} onPageChange={setPage} />;
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const MuchasPaginas: Story = { name: 'Muchas páginas', args: { total: 412, page: 7 } };
export const UnaPagina: Story = { name: 'Una página', args: { total: 8 } };

export const BotonDePagina: Story = {
  name: 'Botón de página · estados',
  parameters: { controls: { disable: true } },
  render: () => (
    <StateGrid
      columns={['Default', 'Hover', 'Activo', 'Deshabilitado']}
      rows={['Número', 'Anterior', 'Siguiente']}
      render={(tipo, estado) => {
        const states: Record<string, 'default' | 'hover' | 'active' | 'disabled'> = {
          Default: 'default',
          Hover: 'hover',
          Activo: 'active',
          Deshabilitado: 'disabled',
        };
        const state = states[estado];
        if (tipo === 'Número') {
          if (state === 'disabled') return null;
          return <PageButtonPreview state={state} label="Página 1">1</PageButtonPreview>;
        }
        if (state === 'active') return null;
        return (
          <PageButtonPreview state={state} label={tipo}>
            <Icon icon={tipo === 'Anterior' ? ChevronLeft : ChevronRight} size={20} />
          </PageButtonPreview>
        );
      }}
    />
  ),
};
