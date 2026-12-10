import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Plus } from 'lucide-react';
import { Button, type ButtonVariant } from './Button';
import { Icon } from '../Icon/Icon';
import { StateGrid } from '../../docs/StateGrid';

const meta = {
  title: 'Átomos/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Texto Botón', variant: 'primary', size: 'md', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary', 'link', 'danger'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    iconLeft: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component: `
Botón de acción de VIAT · Figma **Button** (13:14) y **Button_sm** (894:14658).

**Cuándo usar cada tipo**
- **Primary** — acción confirmatoria. Máximo uno por vista.
- **Secondary** — acción alternativa junto a una Primary.
- **Tertiary** (ghost) — navegación por defecto en la topbar; \`selected\` = abierto/seleccionado.
- **Link** — acción en línea de bajo énfasis.
- **Danger** — solo acciones destructivas o irreversibles (eliminar mantención, anular evento). Solo como botón principal de un *Modal Tipo=Destructivo* y siempre acompañado de un *Cancelar* (Tertiary). No para acciones reversibles (usar Primary + toast con «Deshacer»).

**Copy**: verbo concreto que repita la acción del título («Eliminar», «Anular evento»). Nunca «Sí» u «OK».

**Accesibilidad**: contraste de texto ≥ 5.9:1 en todos los tipos (WCAG AA). El foco es un anillo de 2px \`color/focus/ring\`. \`loading\` expone \`aria-busy\`.
        `,
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Tertiary: Story = { args: { variant: 'tertiary' } };
export const TertiarySelected: Story = { name: 'Tertiary · Selected', args: { variant: 'tertiary', selected: true } };
export const LinkVariant: Story = { name: 'Link', args: { variant: 'link' } };
export const Danger: Story = { args: { variant: 'danger', children: 'Eliminar mantención' } };
export const Loading: Story = { args: { loading: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Small: Story = { name: 'Tamaño sm', args: { size: 'sm' } };
export const WithIcon: Story = {
  name: 'Con ícono',
  args: { variant: 'secondary', iconLeft: <Icon icon={Plus} size={16} />, children: 'Agregar equipo' },
};

const variants: ButtonVariant[] = ['primary', 'secondary', 'tertiary', 'link', 'danger'];
const states = ['Default', 'Hover', 'Pressed', 'Focus', 'Loading', 'Disabled', 'Selected'];

/** Matriz completa Type × State, igual a la del archivo de Figma. Cambia el tema en la barra para ver el modo Dark. */
export const MatrizDeEstados: Story = {
  name: 'Matriz de estados',
  parameters: { layout: 'padded', controls: { disable: true } },
  render: (args) => (
    <StateGrid
      columns={states}
      rows={variants}
      render={(variant, state) => {
        if (state === 'Selected' && variant !== 'tertiary') return null;
        if (state === 'Loading' && variant === 'link') return null;
        return (
          <Button
            {...args}
            variant={variant as ButtonVariant}
            size={args.size}
            loading={state === 'Loading'}
            disabled={state === 'Disabled'}
            selected={state === 'Selected'}
            data-state={state.toLowerCase()}
          >
            Texto Botón
          </Button>
        );
      }}
    />
  ),
};
