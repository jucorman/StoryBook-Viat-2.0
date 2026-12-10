import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as m}from"./dist-DH-M5T-F.js";import{T as d}from"./TarjetaDeEvento-CCrUvSnz.js";import{t as u}from"./EncabezadoDeEvento-C7ttrK_E.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./chevron-right-oOeKGYwk.js";import"./createLucideIcon-My0-esmL.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";const N={title:"Moléculas/Tarjeta de evento",component:d,tags:["autodocs"],args:{tipo:"reduccion-secundaria",ubicacion:"Calle 7",detalle:`Motivo del evento
Desde 06:10`,dato:"N41",onClick:m()},decorators:[e=>a.jsx("div",{style:{width:288},children:a.jsx(e,{})})],parameters:{docs:{description:{component:"\nEvento en curso (no arrastrable) · Figma **Tarjeta de evento** (1235:465).\n\n- **Barra de color = impacto**: restricción (`color/event/restriction`), actividad (`color/event/activity`), mantención (`color/event/maintenance-accent`).\n- El **chevron** indica que la tarjeta abre el evento para editarlo o ubicarlo en el mapa. Toda la tarjeta es un `<button>`.\n- Hover y Focus para navegación con teclado.\n        "}}}},t={},o={parameters:{controls:{disable:!0}},decorators:[e=>a.jsx(e,{})],render:()=>a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 288px)",gap:"8px 16px"},children:[["Default","Hover","Focus"].map(e=>a.jsx("span",{className:"t-mono-label",style:{color:"var(--color-text-secundary)"},children:e},e)),Object.keys(u).flatMap(e=>[void 0,"hover","focus"].map(r=>a.jsx(d,{tipo:e,ubicacion:"Calle 7",detalle:`Motivo del evento
Desde 06:10`,dato:"N41","data-state":r},e+r)))]})};var s,c,i;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:"{}",...(i=(c=t.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var n,l,p;o.parameters={...o.parameters,docs:{...(n=o.parameters)==null?void 0:n.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 288px)',
    gap: '8px 16px'
  }}>
      {['Default', 'Hover', 'Focus'].map(s => <span key={s} className="t-mono-label" style={{
      color: 'var(--color-text-secundary)'
    }}>{s}</span>)}
      {(Object.keys(tiposDeEvento) as TipoEvento[]).flatMap(t => ([undefined, 'hover', 'focus'] as const).map(s => <TarjetaDeEvento key={t + s} tipo={t} ubicacion="Calle 7" detalle={'Motivo del evento\\nDesde 06:10'} dato="N41" data-state={s} />))}
    </div>
}`,...(p=(l=o.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};const F=["Default","Matriz"];export{t as Default,o as Matriz,F as __namedExportsOrder,N as default};
