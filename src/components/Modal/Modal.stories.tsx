import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Modal, type ModalProps } from './Modal';
import { Button } from '../Button/Button';
import { Select } from '../Select/Select';
import { Textarea } from '../Textarea/Textarea';

const operadores = [
  { value: 'rmunoz', label: 'Rodrigo Muñoz' },
  { value: 'cperez', label: 'Carla Pérez' },
  { value: 'jsoto', label: 'Jorge Soto' },
];

function AsignarOperador() {
  return (
    <>
      <Select label="Operador" options={operadores} placeholder="Elige un operador" />
      <Textarea label="Comentario" optional placeholder="Ej.: reemplazo por turno extendido" />
    </>
  );
}

/** Abre el modal real (con capa y portal) desde un botón. */
function ConDisparador({ disparador, ...props }: Omit<ModalProps, 'abierto' | 'onCerrar'> & { disparador: string; onCerrar?: () => void }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <Button variant={props.tipo === 'destructiva' ? 'danger' : 'primary'} onClick={() => setAbierto(true)}>
        {disparador}
      </Button>
      <Modal
        {...props}
        enLinea={false}
        abierto={abierto}
        onCerrar={() => {
          props.onCerrar?.();
          setAbierto(false);
        }}
        onPrincipal={() => {
          props.onPrincipal?.();
          setAbierto(false);
        }}
      />
    </>
  );
}

const meta = {
  title: 'Organismos/Modal',
  component: Modal,
  tags: ['autodocs'],
  args: {
    abierto: true,
    enLinea: true,
    tipo: 'formulario',
    tamano: 'S',
    titulo: 'Asignar operador',
    subtitulo: 'Pala 18 · Calle 12 · Operativo',
    onCerrar: fn(),
    onPrincipal: fn(),
  },
  argTypes: {
    tipo: { control: 'inline-radio', options: ['formulario', 'confirmacion', 'destructiva'] },
    tamano: { control: 'inline-radio', options: ['S', 'M', 'L'] },
    error: { control: 'text' },
    children: { control: false },
    icono: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component: `
Diálogo modal · Figma **Modal** (1001:2201) y **Modal / Capa (fondo + modal)** (1002:70).

**Tipos**
- **Formulario**: cuerpo intercambiable (p. ej. *Asignar operador*, *Crear evento*). Botón principal *Confirmar*.
- **Confirmación**: una o dos frases que dicen qué pasa y si se puede deshacer. Botón *Continuar*.
- **Destructiva**: ícono de basurero y botón *Danger*. El foco inicial va a **Cancelar**.

**Tamaños**: S 400px · M 560px (tablas, p. ej. historial de Acopio) · L 720px.

**Comportamiento**
- Alto máximo 80% de la ventana: al superarlo, el cuerpo hace scroll y el encabezado y el pie quedan fijos.
- Fondo \`color/overlay/scrim\`. Clic en el fondo = Cancelar solo en Formulario y Confirmación; **nunca** en Destructiva.
- **Esc** cierra, el foco queda atrapado dentro del modal y vuelve al botón que lo abrió.
- **Enviando**: spinner en el botón principal; no se puede cerrar hasta que termine.
- **Aviso de error** sobre el contenido cuando falla el envío.

En esta página los ejemplos se dibujan *en línea* (\`enLinea\`) para que se vean sin abrirlos. Las historias **Abrir · …** muestran el modal real con su capa.
        `,
      },
    },
  },
  render: (args) => (
    <Modal {...args}>
      {args.tipo === 'formulario' ? <AsignarOperador /> : 'Pala 18 quedará fuera de servicio a tu nombre. Puedes revertirlo desde el historial.'}
    </Modal>
  ),
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Formulario: Story = {};

export const Confirmacion: Story = {
  name: 'Confirmación',
  args: { tipo: 'confirmacion', titulo: 'Mover equipo', subtitulo: 'Pala 18 · Calle 12 → Calle 14' },
  render: (args) => (
    <Modal {...args}>La Pala 18 pasará de la Calle 12 a la Calle 14. Después podrás elegir su estado.</Modal>
  ),
};

export const Destructiva: Story = {
  args: { tipo: 'destructiva', tamano: 'M', titulo: 'Eliminar evento', subtitulo: 'Bloqueo por trabajos · Calle 7' },
  render: (args) => (
    <Modal {...args}>El bloqueo se quitará del mapa y del turno. Esta acción no se puede deshacer.</Modal>
  ),
};

export const ConError: Story = {
  name: 'Con aviso de error',
  args: { error: 'No pudimos asignar el operador. Revisa tu conexión e inténtalo de nuevo.' },
};

export const Enviando: Story = {
  args: { enviando: true },
};

export const ContenidoLargo: Story = {
  name: 'Contenido largo (scroll)',
  args: { tamano: 'M', titulo: 'Historial de acopio', subtitulo: 'Acopio Calle 9 · PEX 3', textoPrincipal: 'Cerrar', textoSecundario: null },
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ height: 520, display: 'grid', placeItems: 'center', padding: 24 }}><div style={{ height: 460, width: '100%', display: 'flex', justifyContent: 'center' }}><Story /></div></div>],
  render: (args) => (
    <Modal {...args} className="modal-alto-fijo">
      <style>{'.modal-alto-fijo{max-height:100%}'}</style>
      <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 12 }}>
        {Array.from({ length: 16 }, (_, i) => (
          <li key={i} className="t-body-xs-regular">
            <span className="t-mono-data">{`${String(6 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '05'}`}</span> · {i % 3 === 0 ? '−1' : '+2'} baldadas · R. Muñoz
          </li>
        ))}
      </ol>
    </Modal>
  ),
};

export const Matriz: Story = {
  name: 'Matriz · Tipo × Tamaño',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: (args) => (
    <div style={{ display: 'grid', gap: 32, padding: 24, background: 'var(--color-background-canvas)' }}>
      {(['S', 'M', 'L'] as const).map((tamano) => (
        <div key={tamano} style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {(['formulario', 'confirmacion', 'destructiva'] as const).map((tipo) => (
            <div key={tipo} style={{ width: tamano === 'S' ? 400 : tamano === 'M' ? 560 : 720 }}>
              <Modal {...args} tipo={tipo} tamano={tamano} titulo="Título del modal" subtitulo="Contexto: equipo · calle · resultado">
                {tipo === 'formulario' ? (
                  <div style={{ minHeight: 96, boxSizing: 'border-box', display: 'grid', placeItems: 'center', padding: 16, border: '1px dashed var(--color-icon-subtle)', borderRadius: 8, background: 'var(--color-background-canvas)', textAlign: 'center' }} className="t-caption-regular">
                    Contenido del modal · formulario, confirmación o tabla
                  </div>
                ) : (
                  'Explica en una o dos frases qué pasa al confirmar.'
                )}
              </Modal>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const AbrirFormulario: Story = {
  name: 'Abrir · Formulario',
  parameters: { docs: { disable: true } },
  render: (args) => (
    <ConDisparador {...args} disparador="Asignar operador">
      <AsignarOperador />
    </ConDisparador>
  ),
};

export const AbrirDestructiva: Story = {
  name: 'Abrir · Destructiva',
  args: { tipo: 'destructiva', titulo: 'Eliminar evento', subtitulo: 'Bloqueo por trabajos · Calle 7' },
  parameters: { docs: { disable: true } },
  render: (args) => (
    <ConDisparador {...args} disparador="Eliminar evento">
      El bloqueo se quitará del mapa y del turno. Esta acción no se puede deshacer.
    </ConDisparador>
  ),
};
