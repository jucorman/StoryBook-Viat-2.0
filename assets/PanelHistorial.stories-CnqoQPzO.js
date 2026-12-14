import{j as l}from"./jsx-runtime-Cf8x2fCZ.js";import{r as J}from"./index-G8LIXM5I.js";import{fn as r}from"./dist-DH-M5T-F.js";import{P as j}from"./PanelHistorial-DzcXV5JF.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./FilaDeActividad-CY6kFy_J.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./EncabezadoDeEvento-C7ttrK_E.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./createLucideIcon-My0-esmL.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";import"./Select-BppR12X9.js";import"./Field-Cn0S9STa.js";import"./control.module-CrReD9Vi.js";import"./Tabs-B_-AwwzL.js";import"./PanelLateral-CGOMbt8z.js";import"./clock-DdpZ_HrB.js";import"./chevron-right-oOeKGYwk.js";const R=[{id:"r1",hora:"14:20",evento:"mantencion-de-linea",texto:"Mantención de línea en L2",detalle:"Línea 2 · 14:00–16:00 · por M. Rojas"},{id:"r2",hora:"14:05",estado:"operativo",equipo:"Jumbo 09",texto:"Jumbo 09 posicionado en Calle 14",detalle:"Operativo · por J. Soto"},{id:"r3",hora:"13:42",estado:"estacionado",equipo:"Jumbo 09",texto:"Jumbo 09 quedó Estacionado",detalle:"Calle 14 · por J. Soto"},{id:"r4",hora:"13:05",estado:"fuera-de-servicio",equipo:"Dumper DP04",texto:"Dumper DP04 quedó Fuera de servicio",detalle:"Calle 9 · por M. Rojas"},{id:"r5",hora:"12:10",evento:"bloqueo-por-trabajos",texto:"Bloqueo creado en Calle 7",detalle:"Tramo Z4–Z12 · por M. Rojas"},{id:"r6",hora:"12:02",estado:"operativo",equipo:"Dumper DP12",texto:"Dumper DP12 movido a Calle 14",detalle:"Desde Calle 9 · por J. Soto"},{id:"r7",hora:"11:48",estado:"operativo",equipo:"Dumper DP15",texto:"Dumper DP15 volvió a Operativo",detalle:"Calle 3 · por J. Soto"},{id:"r8",hora:"09:15",estado:"operativo",equipo:"Dumper DP12",texto:"Asignado a A. Noa",detalle:"Calle 9 · por M. Rojas"},{id:"r9",hora:"08:10",estado:"estacionado",equipo:"Dumper DP12",texto:"Quedó Estacionado",detalle:"Calle 9 · por P. Díaz"}],Y={title:"Organismos/Panel Historial",component:j,tags:["autodocs"],args:{registros:R,onSeleccionar:r(),onVerOtraHora:r(),onPeriodo:r(),onQuitarEquipo:r(),onCerrar:r()},argTypes:{registros:{control:!1},defaultFiltro:{control:"inline-radio",options:["todo","equipos","eventos"]}},decorators:[o=>l.jsx("div",{style:{height:940,display:"flex"},children:l.jsx(o,{})})],parameters:{layout:"fullscreen",docs:{description:{component:`
Panel del ítem «Historial» del menú lateral · Figma **Panel Historial** (1532:455).

- Registro de **estados, movimientos y eventos** del mapa (sin notas ni comentarios por ahora), **agrupado por hora**, el más reciente arriba. Cada línea es una *Fila de actividad*.
- **Período** (Select): Este turno · Últimas 24 h · Secuencia 7×7 (desde el miércoles 07:00).
- **Filtro = Todo**: pestañas Todo / Equipos / Eventos.
- **Filtro = Equipo**: se abre desde «Ver historial» del *Popover · Equipo*; el chip «Filtrado por …» quita el filtro.
- **Clic en una fila** centra el mapa en el equipo o evento.
- **Ver el mapa a otra hora** abre la Línea de tiempo (Modo histórico).
        `}}}},a={name:"Filtro · Todo"},t={name:"Filtro · Equipo",args:{equipo:"Dumper DP12"}},i={name:"Pestaña Eventos",args:{defaultFiltro:"eventos"}},s={name:"Sin registros",args:{registros:[]}},n={render:o=>{const[b,p]=J.useState(null);return l.jsx(j,{...o,equipo:b,onQuitarEquipo:()=>{var e;(e=o.onQuitarEquipo)==null||e.call(o),p(null)},onSeleccionar:e=>{var u;(u=o.onSeleccionar)==null||u.call(o,e),e.equipo&&p(e.equipo)}})},parameters:{docs:{description:{story:"Clic en una fila de equipo: filtra por ese equipo (simula «Ver historial»). El chip ✕ quita el filtro."}}}};var d,m,c;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Filtro · Todo'
}`,...(c=(m=a.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};var q,v,E;t.parameters={...t.parameters,docs:{...(q=t.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Filtro · Equipo',
  args: {
    equipo: 'Dumper DP12'
  }
}`,...(E=(v=t.parameters)==null?void 0:v.docs)==null?void 0:E.source}}};var f,S,g;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Pestaña Eventos',
  args: {
    defaultFiltro: 'eventos'
  }
}`,...(g=(S=i.parameters)==null?void 0:S.docs)==null?void 0:g.source}}};var h,D,P;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Sin registros',
  args: {
    registros: []
  }
}`,...(P=(D=s.parameters)==null?void 0:D.docs)==null?void 0:P.source}}};var x,F,C;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: args => {
    const [equipo, setEquipo] = useState<string | null>(null);
    return <PanelHistorial {...args} equipo={equipo} onQuitarEquipo={() => {
      args.onQuitarEquipo?.();
      setEquipo(null);
    }} onSeleccionar={r => {
      args.onSeleccionar?.(r);
      if (r.equipo) setEquipo(r.equipo);
    }} />;
  },
  parameters: {
    docs: {
      description: {
        story: 'Clic en una fila de equipo: filtra por ese equipo (simula «Ver historial»). El chip ✕ quita el filtro.'
      }
    }
  }
}`,...(C=(F=n.parameters)==null?void 0:F.docs)==null?void 0:C.source}}};const $=["Todo","FiltroEquipo","SoloEventos","SinRegistros","Interactivo"];export{t as FiltroEquipo,n as Interactivo,s as SinRegistros,i as SoloEventos,a as Todo,$ as __namedExportsOrder,Y as default};
