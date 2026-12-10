import type { CambioDeEstado, SectorResumen } from './piezas';
import type { ConteoEstados, EstadoLinea, ItemAtencion, Restriccion, TipoDeEquipo } from './PanelVistaGeneral';

export const conteos: ConteoEstados = { operativo: 33, estacionado: 8, 'fuera-de-servicio': 4, 'sin-posicionar': 3 };
export const cambios: CambioDeEstado[] = [
  { id: 'c1', equipo: 'DP04', estado: 'fuera-de-servicio', contexto: 'Calle 7 · por M. Rojas', hora: '13:50' },
  { id: 'c2', equipo: 'DP31', estado: 'estacionado', contexto: 'Calle 3 · por J. Soto', hora: '13:12' },
  { id: 'c3', equipo: 'JRS02', estado: 'operativo', contexto: 'Calle 12 · por M. Rojas', hora: '12:58' },
  { id: 'c4', equipo: 'DP18', estado: 'operativo', contexto: 'Calle 9 · por P. Díaz', hora: '12:40' },
  { id: 'c5', equipo: 'JRS14', estado: 'estacionado', contexto: 'Calle 14 · por J. Soto', hora: '12:35' },
];
export const sectores: SectorResumen[] = [
  { sector: 'Norte', operativo: 15, estacionado: 3, fueraDeServicio: 2 },
  { sector: 'Sur', operativo: 12, estacionado: 4, fueraDeServicio: 1 },
  { sector: 'N41', operativo: 5, estacionado: 1, fueraDeServicio: 0 },
  { sector: 'S04', operativo: 1, estacionado: 0, fueraDeServicio: 1, enRevision: true },
];
export const lineas: EstadoLinea[] = [
  { id: 'l1', nombre: 'Línea 1', estado: 'Operando' },
  { id: 'l2', nombre: 'Línea 2', estado: 'Operando' },
  { id: 'l3', nombre: 'Línea 3', estado: 'En mantención · hasta 07:00 · M. Rojas', enMantencion: true },
];
export const restricciones: Restriccion[] = [
  { id: 'r1', titulo: 'Calle 7 · Norte — Bloqueo por trabajos', detalle: 'Tramo Z4–Z12 · desde 12:10 · M. Rojas' },
  { id: 'r2', titulo: 'Calle 12 · Sur — Bloqueo · limpieza de calle', detalle: 'Calle completa · desde 10:40 · J. Soto' },
  { id: 'r3', titulo: 'Calle 19 · Norte — Cierre parcial', detalle: 'Tramo Z2–Z5 · desde 13:20 · P. Díaz' },
];
export const tipos: TipoDeEquipo[] = [
  { tipo: 'Dumper', total: 42, detalle: '29 operando · 7 estacionados · 3 F/S · 3 sin posicionar' },
  { tipo: 'Jumbo', total: 6, detalle: '4 operando · 1 estacionado · 1 F/S' },
];
export const atencionPanel: ItemAtencion[] = [
  { id: 'a1', estado: 'fuera-de-servicio', titulo: '4 fuera de servicio', detalle: 'Más antiguo: DP09 · Calle 9', tiempo: '16 h 20 min' },
  { id: 'a2', estado: 'sin-posicionar', titulo: '3 sin posicionar', detalle: 'Más antiguo: DP27 · esperando 22 min' },
  { id: 'a3', estado: 'operativo', titulo: '2 operativos sin operador', detalle: 'DP45 · JRS11' },
];
export const fueraDeServicio: ItemAtencion[] = [
  { id: 'f1', estado: 'fuera-de-servicio', titulo: 'DP09', detalle: 'Calle 9 · Norte · Macarena Rojas', tiempo: '16 h 20 min' },
  { id: 'f2', estado: 'fuera-de-servicio', titulo: 'JRS07', detalle: 'Calle 21 · Sur · Juan Soto', tiempo: '4 h 17 min' },
  { id: 'f3', estado: 'fuera-de-servicio', titulo: 'DP22', detalle: 'Calle 5 · S04 · Paulo Díaz', tiempo: '1 h 52 min' },
  { id: 'f4', estado: 'fuera-de-servicio', titulo: 'DP04', detalle: 'Calle 7 · Norte · Macarena Rojas', tiempo: '42 min' },
];
export const sinPosicionar: ItemAtencion[] = [
  { id: 's1', estado: 'sin-posicionar', titulo: 'DP27', detalle: 'Agregado por J. Soto', tiempo: 'esperando 22 min' },
  { id: 's2', estado: 'sin-posicionar', titulo: 'JRS09', detalle: 'Agregado por M. Rojas', tiempo: 'esperando 9 min' },
  { id: 's3', estado: 'sin-posicionar', titulo: 'DP33', detalle: 'Agregado por M. Rojas', tiempo: 'esperando 4 min' },
];
export const sinOperador: ItemAtencion[] = [
  { id: 'o1', estado: 'operativo', titulo: 'DP45', detalle: 'Calle 16 · Norte', tiempo: 'sin operador 35 min' },
  { id: 'o2', estado: 'operativo', titulo: 'JRS11', detalle: 'Calle 4 · Sur', tiempo: 'sin operador 12 min' },
];
