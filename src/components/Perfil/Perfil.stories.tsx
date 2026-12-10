import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { AvatarPerfil, MenuDePerfil, Perfil, type TamanoTexto } from './Perfil';

const meta = {
  title: 'Organismos/Perfil',
  component: Perfil,
  tags: ['autodocs'],
  args: {
    nombre: 'Juan Cortés',
    iniciales: 'JC',
    perfil: 'coordinador',
    tipo: 'con-nombre',
    onGestion: fn(),
    onCerrarSesion: fn(),
    onModoOscuro: fn(),
    onTamanoTexto: fn(),
  },
  argTypes: {
    perfil: { control: 'inline-radio', options: ['lectura', 'supervisor', 'coordinador', 'administrador'] },
    tipo: { control: 'inline-radio', options: ['con-nombre', 'avatar'] },
    tamanoTexto: { control: 'inline-radio', options: ['normal', 'grande', 'muy-grande'] },
  },
  decorators: [(Story) => <div style={{ minHeight: 460, display: 'flex', justifyContent: 'flex-end' }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Avatar + Menú de perfil · Figma **Avatar** (803:164) y **Menú de perfil** (803:237).

**Avatar**
- *Con nombre* (recomendado en el Topbar, monitores de 32"): avatar, nombre, perfil y flecha. Sirve para saber quién tiene la sesión abierta, porque hay cuentas compartidas de sala.
- *Avatar*: solo el círculo, para espacios estrechos.
- Estados: Default, Hover, Focus y Abierto (flecha hacia arriba).

**Menú de perfil**
- Encabezado con el nombre y la etiqueta del perfil (neutra; no usa colores de estado).
- Muestra solo lo que el perfil puede usar (Manual slides 5, 38 y 44): **Coordinador** suma *Gestión de operadores*; **Administrador** suma *Usuarios y perfiles* y *Mapa*.
- **Modo oscuro** y **Tamaño del texto** (Normal 100% · Grande 112,5% · Muy grande 125%; escala toda la interfaz y se recuerda por usuario).
- **Cerrar sesión** siempre al final, separado.
- Teclado: ↑↓ recorren el menú, Inicio/Fin, Esc cierra y devuelve el foco al avatar.
        `,
      },
    },
  },
  render: (args) => {
    const [oscuro, setOscuro] = useState(false);
    const [tamano, setTamano] = useState<TamanoTexto>('normal');
    return (
      <Perfil
        {...args}
        modoOscuro={oscuro}
        onModoOscuro={(v) => { args.onModoOscuro?.(v); setOscuro(v); }}
        tamanoTexto={tamano}
        onTamanoTexto={(t) => { args.onTamanoTexto?.(t); setTamano(t); }}
      />
    );
  },
} satisfies Meta<typeof Perfil>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ConNombre: Story = { name: 'Con nombre' };

export const SoloAvatar: Story = { name: 'Solo avatar', args: { tipo: 'avatar' } };

export const Abierto: Story = { args: { defaultAbierto: true } };

export const Administrador: Story = { args: { perfil: 'administrador', defaultAbierto: true } };

export const MatrizAvatar: Story = {
  name: 'Matriz · Avatar',
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <div style={{ minHeight: 0 }}><Story /></div>],
  render: () => {
    const estados = [
      { nombre: 'Default', props: {} },
      { nombre: 'Hover', props: { 'data-state': 'hover' as const } },
      { nombre: 'Focus', props: { 'data-state': 'focus' as const } },
      { nombre: 'Abierto', props: { abierto: true } },
    ];
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 200px)', gap: 24, alignItems: 'center' }}>
        {(['avatar', 'con-nombre'] as const).map((tipo) =>
          estados.map((e) => (
            <div key={tipo + e.nombre} style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
              <AvatarPerfil nombre="Juan Cortés" iniciales="JC" perfil="coordinador" tipo={tipo} {...e.props} />
              <span className="t-caption-regular" style={{ color: 'var(--color-text-secundary)' }}>{e.nombre}</span>
            </div>
          )),
        )}
      </div>
    );
  },
};

export const MatrizMenu: Story = {
  name: 'Matriz · Menú por perfil',
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <div style={{ minHeight: 0 }}><Story /></div>],
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
      {(['supervisor', 'coordinador', 'administrador'] as const).map((perfil) => (
        <MenuDePerfil key={perfil} nombre="Juan Cortés" perfil={perfil} />
      ))}
    </div>
  ),
};
