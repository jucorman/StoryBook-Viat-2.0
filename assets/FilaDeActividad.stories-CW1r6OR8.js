import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{F as o}from"./FilaDeActividad-CY6kFy_J.js";import"./index-yBjzXJbu.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./EncabezadoDeEvento-C7ttrK_E.js";import"./IconButton-BpVPYJ-a.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./createLucideIcon-My0-esmL.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";const f={title:"Moléculas/Fila de actividad",component:o,tags:["autodocs"],args:{estado:"estacionado",texto:"Jumbo 09 quedó Estacionado",detalle:"Calle 14 · por J. Soto",hora:"13:42"},decorators:[v=>e.jsx("ul",{style:{width:288,margin:0,padding:0},children:e.jsx(v,{})})],parameters:{docs:{description:{component:"\nUna línea de «Actividad del turno» · Figma **Fila de actividad** (1447:28).\n\n- **Cambio de estado**: usa el Indicador de estado (prop `estado`).\n- **Evento**: usa el ícono del tipo con el color de su categoría (prop `evento`).\n- Hora a la derecha en Mono. Se renderiza como `<li>`: ponla dentro de una lista.\n        "}}}},a={name:"Cambio de estado"},t={args:{estado:void 0,evento:"bloqueo-por-trabajos",texto:"Bloqueo en Calle 7 · Z4–Z12",detalle:"por M. Rojas",hora:"12:05"}},r={name:"Actividad del turno",parameters:{controls:{disable:!0}},render:()=>e.jsxs(e.Fragment,{children:[e.jsx(o,{estado:"estacionado",texto:"Jumbo 09 quedó Estacionado",detalle:"Calle 14 · por J. Soto",hora:"13:42"}),e.jsx(o,{evento:"acopio",texto:"Acopio en Calle 12 · 3 → 2",detalle:"por Tú",hora:"13:10"}),e.jsx(o,{estado:"fuera-de-servicio",texto:"Dumper 04 quedó Fuera de servicio",detalle:"Falla hidráulica · por A. Noa",hora:"12:48"}),e.jsx(o,{evento:"bloqueo-por-trabajos",texto:"Bloqueo en Calle 7 · Z4–Z12",detalle:"por M. Rojas",hora:"12:05"}),e.jsx(o,{estado:"operativo",texto:"LHD 04 quedó Operativo",detalle:"Calle 33 · con A. Noa",hora:"11:30"})]})};var d,i,s;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Cambio de estado'
}`,...(s=(i=a.parameters)==null?void 0:i.docs)==null?void 0:s.source}}};var l,n,c;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    estado: undefined,
    evento: 'bloqueo-por-trabajos',
    texto: 'Bloqueo en Calle 7 · Z4–Z12',
    detalle: 'por M. Rojas',
    hora: '12:05'
  }
}`,...(c=(n=t.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};var p,m,u;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Actividad del turno',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <>
      <FilaDeActividad estado="estacionado" texto="Jumbo 09 quedó Estacionado" detalle="Calle 14 · por J. Soto" hora="13:42" />
      <FilaDeActividad evento="acopio" texto="Acopio en Calle 12 · 3 → 2" detalle="por Tú" hora="13:10" />
      <FilaDeActividad estado="fuera-de-servicio" texto="Dumper 04 quedó Fuera de servicio" detalle="Falla hidráulica · por A. Noa" hora="12:48" />
      <FilaDeActividad evento="bloqueo-por-trabajos" texto="Bloqueo en Calle 7 · Z4–Z12" detalle="por M. Rojas" hora="12:05" />
      <FilaDeActividad estado="operativo" texto="LHD 04 quedó Operativo" detalle="Calle 33 · con A. Noa" hora="11:30" />
    </>
}`,...(u=(m=r.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};const J=["CambioDeEstado","Evento","ActividadDelTurno"];export{r as ActividadDelTurno,a as CambioDeEstado,t as Evento,J as __namedExportsOrder,f as default};
