# VIAT — Design System (Storybook)

Implementación en React + TypeScript del archivo de Figma **Codelco — Design System** (VIAT v1.0), documentada en Storybook 8.

## Requisitos

Node 22 (instalado con nvm). En una terminal nueva queda disponible automáticamente; si no:

```bash
source ~/.nvm/nvm.sh
```

## Comandos

```bash
npm install            # dependencias
npm run storybook      # http://localhost:6006
npm run build-storybook  # versión estática en storybook-static/
npm run tokens         # regenera src/tokens/tokens.css desde tokens/figma-variables.txt
npm run typecheck
```

## Estructura

```
tokens/figma-variables.txt   ← fuente de verdad exportada de Figma (variables + modos Light/Dark)
scripts/build-tokens.mjs     ← genera src/tokens/tokens.css y tokens.json
src/styles/                  ← reset, tipografía (.t-*), animaciones
src/components/<Nombre>/     ← Componente.tsx + .module.css + .stories.tsx
src/foundations/*.mdx        ← páginas de Color, Tipografía, Espaciado, Elevación, Motion, Iconos
src/docs/                    ← helpers de documentación
```

## Convenciones

- Variables de Figma → CSS custom properties: `color/text/primary` → `--color-text-primary`.
- Los componentes usan solo tokens semánticos (`--color-*`, `--button-*`).
- Tema: `data-theme="light" | "dark"` en `<html>` o en un contenedor.
- Los estados visuales (hover, pressed, focus) también se pueden forzar con `data-state="hover"` para documentación.

## Estado

- ✅ Fase 1 — Foundations + átomos: Button, Icon Button, Badge, Toggle, Checkbox, Tooltip, Enlace, Ícono de equipo.
- 🟡 Fase 2 — Moléculas:
  - ✅ Text Input, Textarea, Tabs, Paginación, Date Time Picker, Stepper, Aviso, Leyenda de estados y Fila de resultado.
  - ✅ Popover (base), Encabezado de evento y Riel de zanjas (con Tirador).
  - ✅ Fila de equipo, Fila de evento, Fila de actividad, Tarjeta de evento, Tarjeta de nota y Nueva nota.
  - ⏳ Popover · Equipo (propuesta por validar en Figma).
- 🟡 Fase 3 — Organismos:
  - ✅ Select, Buscador, Popover · Tramo, Popover · Acopio, Popover · Elegir estado (con Opción de estado) y Control de capas.
  - ✅ Modal, Menú lateral (con Rail Item) y Topbar (con Chip Nivel provisorio).
  - ✅ Perfil (Avatar + Menú de perfil) y Panel Equipos (con Grupo de equipos y estado Cargando).
  - ✅ Panel Eventos y Panel Turno.
  - ✅ Panel Historial.
  - ✅ Panel Vista general (320px) y Vista general expandida (pantalla completa), con Tarjeta de estado, Fila de cambio, Fila colapsable, Fila de barra y Matriz sector × estado.
  - ✅ Modo histórico: Banda, marco del mapa (borde inverso 3px) y Selector de momento.

### Ejemplos de uso
- ✅ Ejemplos de uso/Pantalla principal (Figma «Demo · Un turno en VIAT», 1621:10): Topbar + Menú lateral + panel + mapa conectados con datos de ejemplo, para ver los componentes trabajando juntos. No es la app ni un recorrido guiado. Arrastrar al mapa suelta el equipo o evento en un punto fijo (Calle 11 / Calle 7).

### Átomos del mapa, Marcadores y Taller
- ✅ Átomos propios: Tirador, Line Status Indicator y Scrollbar (cada uno en su carpeta y su página de Storybook).
- ✅ Moléculas/Marcadores del mapa: Marcador de equipo según `Market_equipos` (2554:385606): círculo 56px, código y punta; Punto de notificación (2285:65169), Grupo de marcadores y Marcador de evento.
- ✅ Moléculas/Taller: `Taller` (2756:539471) cerrado, «Cuando entra el marker» y abierto (equipos agrupados por estado, arrastrables), más Zona de servicio (2329:1566).
- ✅ Organismos/Mapa: plano del nivel de acarreo (SVG de referencia) con elementos en coordenadas del plano.
- Por validar: Taller · Opciones B/C (chips o lista agrupada) siguen en exploración en Figma; se implementó la variante del componente. «Zonas de servicio · Grupo» espera a Popover · Equipo.

### Decisiones · Vista general y Modo histórico
- La vista expandida de Figma también trae «Por tipo de equipo» y «Disponibilidad del turno» (gráfico hora a hora), pero quedan fuera del frame visible; no se implementaron.
- La tarjeta activa (filtro del mapa) no tiene estado en Figma: se marca con borde de 2px en `text/primary`.
- Selector de momento: el límite («¿solo la secuencia actual?») está por validar en Figma; en código se pasa con `min`/`max` y fuera de rango muestra error y deshabilita «Ver el mapa».
- Íconos Material (report, warning, block, build, history) se reemplazan por sus equivalentes de Lucide.

### Decisiones de implementación que conviene validar en Figma

- **Error en formularios**: Text Field usa `color/input/bg-danger` + `color/border/error`, pero Textarea y Select usan `color/etiquetas/*`. En código, los tres usan los tokens `input/*`.
- **Date Time Picker**: Figma no incluye un calendario desplegable. En código se usa el selector nativo del navegador; el campo muestra el valor con el formato de Figma (`21/10/2026 · 06:00`).
- **Indicador de estado** (en Fila de resultado): los símbolos ✓ ‖ × se dibujaron en SVG propio siguiendo la descripción de Figma (Material Symbols).
- **Leyenda de estados · Arrastrando**: la descripción de Figma dice «borde de foco», pero el componente usa `color/border/default`. En código se sigue el componente.
- **Select**: Figma no define un estado para la opción seleccionada ni para el hover del menú. En código, la opción seleccionada lleva un check con `color/icon/brand` y el hover usa `color/card/bg-hover`.
- **Ícono Dinamita** (Reducción secundaria): es un SVG propio de Figma con el color fijo en el trazo; en código se usa como máscara CSS para que tome el color del token.
- **Popover · Tramo**: en la exportación de Figma el riel no aparece dentro del popover, pero la descripción dice que es el control principal; en código se incluye.
- **Stepper**: al hacer clic en − / + ya no aparece el anillo de foco (solo con teclado en el valor); antes quedaba marcado después de cada clic.
- **Íconos de equipo**: los SVG exportados de Figma traían el fondo del lienzo y el borde punteado del component set; se quitaron. En la Fila de equipo, el Indicador de estado de 12 px es solo un punto de color (los símbolos aparecen desde 16 px).
- **Tarjeta de nota · Fijada**: la descripción de Figma dice «borde ámbar», pero el componente usa `color/event/maintenance-accent` (azul). En código se sigue el componente.
- **Fila de equipo**: Figma no muestra dónde va «Cambiar operador» ni el Punto de notificación en una variante visible. En código, el enlace va bajo el detalle y el punto a la derecha.
- **Modal · medidas**: anchos fijos S 400px, M 560px y L 720px (la descripción de Figma solo nombra S y M; L sale del component set). Las 9 variantes miden igual que en Figma (p. ej. Formulario S 400×282); el borde va hacia adentro y el mensaje usa Body SM.
- **Modal · Esc**: si hay un menú abierto dentro del modal (Select, Buscador), Esc cierra primero ese menú y luego el modal.
- **Menú lateral · Activo**: el fondo del ítem activo usa `color/accent/orange` al 12% (Figma usa el token con opacidad); el hover activo, al 20%.
- **Menú lateral · ítem Vista**: está oculto en Figma y no se incluye en los ítems por defecto.
- **Chip Nivel**: está *pendiente* en Figma. La versión en código (pill de 32px y menú de sectores con «Más opciones de vista →») es provisoria.
- **Logo e íconos del menú**: los SVG exportados de Figma traían el fondo del lienzo y el borde punteado; se quitaron. Los íconos del menú se usan como máscara CSS para tomar el color del texto.
- **Button · alto**: el borde de 1px sumaba 2px al alto (40px en vez de 38px; sm 32px en vez de 30px). Se corrigió en el átomo, así que afecta a todos los botones.
- **Menú de perfil · Coordinador**: la descripción de Figma dice que suma «Gestión de operadores», pero la variante Coordinador no muestra la sección Gestión. En código se sigue la descripción.
- **Panel Equipos · fase**: si no se indica, se usa la regla sugerida en Figma (Puesta en marcha si más del 25% está sin posicionar), que sigue por validar.
- **Panel Equipos · Sin posicionar**: el buscador interno es un campo propio de 40px (Figma usa *Text Input_buscador*). «Ver los N equipos» muestra todos los equipos sin posicionar.
- **Paneles · estructura común**: Equipos, Eventos y Turno comparten `_internal/PanelLateral` (320px, encabezado con ✕, scroll).
- **Fila de evento · Mantención de línea**: muestra → en vez de ⠿, porque abre su formulario en lugar de arrastrarse (así aparece en Panel Eventos).
- **Panel Eventos · orden**: se siguió la variante del component set (Nuevo evento arriba, En curso abajo), aunque la descripción dice «En curso arriba».
- **Fila de actividad**: el estado se muestra como punto de 12px (como en Panel Historial) y la fila puede ser clicable (`onClick`), porque en Historial el clic centra el mapa.
- **Panel Historial · filtros**: la pestaña Equipos muestra los cambios de estado y movimientos, y Eventos solo los eventos. El período cambia el texto del Select; los datos los entrega quien usa el panel.
