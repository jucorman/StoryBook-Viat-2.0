import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { DateTimePicker } from './DateTimePicker';

const meta = {
  title: 'Moléculas/Date Time Picker',
  component: DateTimePicker,
  tags: ['autodocs'],
  args: { label: 'Inicio de mantención', onChange: fn() },
  argTypes: { label: { control: 'text' }, helper: { control: 'text' }, error: { control: 'text' } },
  decorators: [(Story) => <div style={{ width: 280 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Selector de fecha y hora · Figma **Date Time Picker** (102:17) y **Date Field** (659:1691).

Se usa en la línea de tiempo (histórico de movimientos) y en las horas de inicio/fin de mantención.

- Muestra el valor con el formato de Figma: **21/10/2026 · 06:00**.
- Al hacer clic, o con **Enter/Espacio**, abre el selector nativo del navegador. Con el teclado también se pueden escribir los segmentos directamente.
- El valor usa el formato de \`<input type="datetime-local">\` (\`YYYY-MM-DDTHH:mm\`). Usa \`min\`/\`max\` para limitar el rango.
- **Error**: se conserva el valor; borde, ícono y mensaje en danger, y el mensaje repite el valor en negrita.
        `,
      },
    },
  },
} satisfies Meta<typeof DateTimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: '2024-12-20T01:00' } };
export const Error: Story = {
  args: {
    label: 'Término',
    defaultValue: '2026-10-21T05:00',
    error: <>El término <b>05:00</b> debe ser posterior al inicio (06:00).</>,
  },
};
export const Disabled: Story = { args: { disabled: true, helper: 'Disponible cuando elijas un equipo.' } };
export const ReadOnly: Story = { name: 'Read-only', args: { readOnly: true, defaultValue: '2026-10-21T06:00' } };

export const InicioYTermino: Story = {
  name: 'Inicio y término (validación)',
  parameters: { controls: { disable: true } },
  render: () => {
    const [inicio, setInicio] = useState('2026-10-21T06:00');
    const [fin, setFin] = useState('2026-10-21T05:00');
    const invalido = fin !== '' && fin <= inicio;
    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <DateTimePicker label="Inicio" value={inicio} onChange={setInicio} />
        <DateTimePicker
          label="Término"
          value={fin}
          min={inicio}
          onChange={setFin}
          error={invalido ? <>El término <b>{fin.slice(11)}</b> debe ser posterior al inicio ({inicio.slice(11)}).</> : undefined}
        />
      </div>
    );
  },
};

export const Estados: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 280px)', gap: 24 }}>
      <DateTimePicker label="Default" />
      <DateTimePicker label="Filled" defaultValue="2024-12-20T01:00" />
      <DateTimePicker label="Hover" data-state="hover" />
      <DateTimePicker label="Focus" data-state="focus" />
      <DateTimePicker label="Error" defaultValue="2026-10-21T05:00" error={<>El término <b>05:00</b> debe ser posterior al inicio (06:00).</>} />
      <DateTimePicker label="Disabled" disabled />
      <DateTimePicker label="Read-only" defaultValue="2026-10-21T06:00" readOnly />
    </div>
  ),
};
