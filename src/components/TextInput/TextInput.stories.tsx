import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { TextInput } from './TextInput';

const meta = {
  title: 'Moléculas/Text Input',
  component: TextInput,
  tags: ['autodocs'],
  args: {
    label: 'Número de equipo',
    optional: true,
    placeholder: 'ej. Pala 18',
    helper: 'Escribe el número que aparece en el equipo.',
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
        component: `
Campo de texto de una línea (40px) · Figma **Text Field** (654:82).

Se compone de **Label + campo + Helper**. Sin \`label\` ni \`helper\` es solo el campo (Figma: *Text Input*).

**Estados**
- **Error**: el valor se mantiene en color primario; borde y mensaje en danger, con ícono de alerta. El mensaje repite el valor en negrita, recortado a ~20 caracteres: «No encontramos el equipo **Pala 81**. Revisa el número.». Si el campo está vacío: «Ingresa un número de equipo».
- **Disabled**: placeholder atenuado; usa el helper para explicar el motivo.
- **Read-only**: sin borde, solo la superficie.

El helper y el error quedan enlazados al campo con \`aria-describedby\`, y el error se anuncia con \`aria-live\`.
        `,
      },
    },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Error: Story = {
  args: {
    defaultValue: 'Pala 81',
    error: (
      <>
        No encontramos el equipo <b>Pala 81</b>. Revisa el número.
      </>
    ),
  },
};

export const Disabled: Story = {
  args: { disabled: true, helper: 'Disponible cuando elijas un turno.' },
};

export const ReadOnly: Story = {
  name: 'Read-only',
  args: { readOnly: true, defaultValue: 'Pala 18', helper: undefined },
};

export const SoloCampo: Story = {
  name: 'Solo campo (sin label)',
  args: { label: undefined, helper: undefined, optional: false, placeholder: 'Buscar equipo (ej. Pala 18)', 'aria-label': 'Buscar equipo' },
};

export const Estados: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 280px)', gap: 24 }}>
      <TextInput label="Default" placeholder="ej. Pala 18" helper="Escribe el número que aparece en el equipo." />
      <TextInput label="Hover" placeholder="ej. Pala 18" data-state="hover" />
      <TextInput label="Focus" placeholder="ej. Pala 18" data-state="focus" />
      <TextInput label="Error" defaultValue="Pala 81" error={<>No encontramos el equipo <b>Pala 81</b>. Revisa el número.</>} />
      <TextInput label="Disabled" placeholder="ej. Pala 18" disabled helper="Disponible cuando elijas un turno." />
      <TextInput label="Read-only" defaultValue="Pala 18" readOnly />
    </div>
  ),
};
