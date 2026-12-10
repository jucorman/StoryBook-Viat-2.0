import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as d}from"./dist-DH-M5T-F.js";import{F as r}from"./FilaDeEvento-RgDH3CJN.js";import{t as m}from"./EncabezadoDeEvento-C7ttrK_E.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./chevron-right-oOeKGYwk.js";import"./createLucideIcon-My0-esmL.js";import"./grip-vertical-B_Cipi8k.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";const S={title:"Moléculas/Fila de evento",component:r,tags:["autodocs"],args:{tipo:"reduccion-secundaria",onClick:d()},decorators:[e=>a.jsx("div",{style:{width:288},children:a.jsx(e,{})})],parameters:{docs:{description:{component:"\nFila de la lista «Eventos» del menú de acciones (manual VIAT, slide 26) · Figma **Fila de evento** (876:4361).\n\n- **Toda la fila es el objetivo de clic** (48 px de alto). Al activarla, el evento queda listo para arrastrar a una calle (slide 27). El ⠿ es una señal visual, no un botón aparte.\n- Ícono de 20 px en círculo de 32 px con el color de su categoría: restricción (rojo), actividad (neutro), mantención.\n- Hover: `color/card/bg-hover`. Focus: `color/focus/ring` 1.5 px.\n- En código es un `<button>` con `aria-label` «Agregar <evento> al mapa».\n- **Mantención de línea** (slides 32–34) abre el formulario de líneas 1·2·3 con hora de inicio y término; no se arrastra a una calle.\n        "}}}},o={},t={parameters:{controls:{disable:!0}},decorators:[e=>a.jsx(e,{})],render:()=>a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 288px)",gap:"4px 16px"},children:[["Default","Hover","Focus"].map(e=>a.jsx("span",{className:"t-mono-label",style:{color:"var(--color-text-secundary)"},children:e},e)),Object.keys(m).flatMap(e=>[a.jsx(r,{tipo:e},e+"d"),a.jsx(r,{tipo:e,"data-state":"hover"},e+"h"),a.jsx(r,{tipo:e,"data-state":"focus"},e+"f")])]})};var s,i,l;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:"{}",...(l=(i=o.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var n,c,p;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 288px)',
    gap: '4px 16px'
  }}>
      {['Default', 'Hover', 'Focus'].map(s => <span key={s} className="t-mono-label" style={{
      color: 'var(--color-text-secundary)'
    }}>{s}</span>)}
      {(Object.keys(tiposDeEvento) as TipoEvento[]).flatMap(t => [<FilaDeEvento key={t + 'd'} tipo={t} />, <FilaDeEvento key={t + 'h'} tipo={t} data-state="hover" />, <FilaDeEvento key={t + 'f'} tipo={t} data-state="focus" />])}
    </div>
}`,...(p=(c=t.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};const A=["Default","Matriz"];export{o as Default,t as Matriz,A as __namedExportsOrder,S as default};
