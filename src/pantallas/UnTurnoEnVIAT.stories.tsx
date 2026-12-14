import type { Meta, StoryObj } from '@storybook/react';
import { UnTurnoEnVIAT } from './UnTurnoEnVIAT';

const meta = {
  title: 'Ejemplos de uso/Pantalla principal',
  component: UnTurnoEnVIAT,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `Ejemplo de cómo se combinan los componentes del DS en la pantalla principal de VIAT (Figma: «Demo · Un turno en VIAT», 1621:10): **Topbar**, **Menú lateral**, un **panel** y el **Mapa** con marcadores, Taller, zonas de servicio, Leyenda de estados y Control de capas.

Los componentes están conectados con datos de ejemplo: el menú abre cada panel, arrastrar un equipo «Sin posicionar» o un evento al mapa abre su popover, las tarjetas del Resumen filtran el mapa y el Historial puede pasar el mapa a modo histórico. No es la app: sirve para ver los componentes trabajando juntos.`,
      },
    },
  },
} satisfies Meta<typeof UnTurnoEnVIAT>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SoloMapa: Story = { name: 'Solo mapa' };
export const ConEquipos: Story = { name: 'Con panel Equipos', args: { panelInicial: 'equipos' } };
export const ConEventos: Story = { name: 'Con panel Eventos', args: { panelInicial: 'eventos' } };
export const ConTurno: Story = { name: 'Con panel Turno', args: { panelInicial: 'turno' } };
export const ConResumen: Story = { name: 'Con panel Resumen', args: { panelInicial: 'resumen' } };
export const ConHistorial: Story = { name: 'Con panel Historial', args: { panelInicial: 'historial' } };
