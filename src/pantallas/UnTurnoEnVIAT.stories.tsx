import type { Meta, StoryObj } from '@storybook/react';
import { UnTurnoEnVIAT } from './UnTurnoEnVIAT';

const meta = {
  title: 'Pantallas/Un turno en VIAT',
  component: UnTurnoEnVIAT,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `Pantalla completa del demo **Un turno en VIAT** (Figma: página «Demo · Un turno en VIAT», 1621:10), armada solo con componentes del DS.

Recorrido (la pista abajo a la derecha dice qué hacer):
1. **Inicio del turno**: abre *Turno* y lee las notas.
2. **Puesta en marcha**: en *Equipos*, arrastra **Dumper 020** (Sin posicionar) al mapa y elige su estado.
3. **Durante el turno**: en *Eventos*, arrastra **Bloqueo por trabajos** al mapa y elige el tramo entre zanjas.
4. **Seguimiento**: en *Resumen*, toca la tarjeta **Fuera de servicio** para filtrar el mapa.
5. **Historial**: «Ver el mapa a otra hora» deja el mapa en modo histórico (solo lectura).
6. **Entregar el turno**: en *Turno*, escribe una nota y fíjala con el candado.`,
      },
    },
  },
} satisfies Meta<typeof UnTurnoEnVIAT>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Recorrido: Story = { name: 'Recorrido guiado' };
export const PuestaEnMarcha: Story = { name: 'Equipos abierto', args: { panelInicial: 'equipos', conPista: false } };
export const ConEventos: Story = { name: 'Eventos abierto', args: { panelInicial: 'eventos', conPista: false } };
export const ConResumen: Story = { name: 'Resumen abierto', args: { panelInicial: 'resumen', conPista: false } };
