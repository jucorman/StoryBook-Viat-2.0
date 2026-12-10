import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Textarea } from './Textarea';

const meta = {
  title: 'Moléculas/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    label: 'Descripción',
    optional: true,
    placeholder: 'Describe qué pasó y dónde…',
    onChange: fn(),
  },
  argTypes: {
    label: { control: 'text' },
    helper: { control: 'text' },
    error: { control: 'text' },
  },
  decorators: [(Story) => <div style={{ width: 280 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'Campo multilínea, alto mínimo de 88px (3 líneas) y redimensionable en vertical · Figma **Textarea** (222:21) y **Textarea Field** (659:1716).\n\nComparte estados y reglas con Text Input. En Error se conserva el valor; borde y mensaje en danger, con ícono de alerta.',
      },
    },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: 'Turno tranquilo, sin novedades en las últimas 2 horas.' } };
export const Error: Story = { args: { error: 'Describe el evento para poder registrarlo.' } };
export const Disabled: Story = { args: { disabled: true } };
export const ReadOnly: Story = {
  name: 'Read-only',
  args: { readOnly: true, defaultValue: 'Correa transportadora detenida en la calle 12.' },
};

export const Estados: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 280px)', gap: 24 }}>
      <Textarea label="Default" placeholder="Describe qué pasó y dónde…" />
      <Textarea label="Filled" defaultValue="Turno tranquilo, sin novedades en las últimas 2 horas." />
      <Textarea label="Hover" placeholder="Describe qué pasó y dónde…" data-state="hover" />
      <Textarea label="Focus" placeholder="Describe qué pasó y dónde…" data-state="focus" />
      <Textarea label="Error" placeholder="Describe qué pasó y dónde…" error="Describe el evento para poder registrarlo." />
      <Textarea label="Disabled" placeholder="Describe qué pasó y dónde…" disabled />
      <Textarea label="Read-only" defaultValue="Correa transportadora detenida en la calle 12." readOnly />
    </div>
  ),
};
