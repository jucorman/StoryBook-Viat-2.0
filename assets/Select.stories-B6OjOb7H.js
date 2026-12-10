import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as A}from"./dist-DH-M5T-F.js";import{S as a}from"./Select-BppR12X9.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Field-Cn0S9STa.js";import"./control.module-CrReD9Vi.js";const r=[{value:"gg",label:"Gabriel González"},{value:"pv",label:"Patricio Valenzuela"},{value:"aa",label:"Alejandro Alzamora"},{value:"mr",label:"María Rojas",disabled:!0}],w={title:"Organismos/Select",component:a,tags:["autodocs"],args:{label:"Operador",placeholder:"Seleccionar operador…",options:r,onChange:A()},argTypes:{label:{control:"text"},helper:{control:"text"},error:{control:"text"},options:{control:!1}},decorators:[i=>e.jsx("div",{style:{width:280,minHeight:240},children:e.jsx(i,{})})],parameters:{layout:"padded",docs:{description:{component:`
Selector de una opción · Figma **Select** (99:12), **Select (Open)** (99:16) y **Select Field** (659:1656).

El menú es propio (no el \`<select>\` nativo) para respetar el diseño: superficie con borde, radio 12, ítems de 40px en Body XS/Medium.

**Teclado**: ↑/↓ abren y recorren, Enter/Espacio eligen, Esc cierra, Inicio/Fin van a los extremos y escribir una letra salta a la opción que empieza con ella. Usa el patrón ARIA *combobox + listbox*.

Con \`name\`, agrega un \`<input type="hidden">\` para formularios nativos.
        `}}}},o={},l={args:{defaultValue:"gg"}},s={args:{defaultValue:"gg",defaultOpen:!0}},t={args:{defaultValue:"gg",error:"Gabriel González ya tiene un equipo asignado en este turno."}},n={args:{disabled:!0,helper:"Elige primero un equipo."}},d={name:"Read-only",args:{readOnly:!0,defaultValue:"gg"}},p={parameters:{controls:{disable:!0}},decorators:[i=>e.jsx(i,{})],render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, 280px)",gap:24,paddingBottom:180},children:[e.jsx(a,{label:"Default",options:r,placeholder:"Seleccionar operador…"}),e.jsx(a,{label:"Filled",options:r,defaultValue:"gg"}),e.jsx(a,{label:"Hover",options:r,placeholder:"Seleccionar operador…","data-state":"hover"}),e.jsx(a,{label:"Focus",options:r,placeholder:"Seleccionar operador…","data-state":"focus"}),e.jsx(a,{label:"Error",options:r,defaultValue:"gg",error:"Ya tiene un equipo asignado."}),e.jsx(a,{label:"Disabled",options:r,placeholder:"Seleccionar operador…",disabled:!0}),e.jsx(a,{label:"Read-only",options:r,defaultValue:"gg",readOnly:!0}),e.jsx(a,{label:"Open",options:r,defaultValue:"gg",defaultOpen:!0})]})};var c,u,g;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(g=(u=o.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var m,b,f;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    defaultValue: 'gg'
  }
}`,...(f=(b=l.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};var S,y,x;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    defaultValue: 'gg',
    defaultOpen: true
  }
}`,...(x=(y=s.parameters)==null?void 0:y.docs)==null?void 0:x.source}}};var h,O,V;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    defaultValue: 'gg',
    error: 'Gabriel González ya tiene un equipo asignado en este turno.'
  }
}`,...(V=(O=t.parameters)==null?void 0:O.docs)==null?void 0:V.source}}};var j,v,E;n.parameters={...n.parameters,docs:{...(j=n.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    disabled: true,
    helper: 'Elige primero un equipo.'
  }
}`,...(E=(v=n.parameters)==null?void 0:v.docs)==null?void 0:E.source}}};var z,F,R;d.parameters={...d.parameters,docs:{...(z=d.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Read-only',
  args: {
    readOnly: true,
    defaultValue: 'gg'
  }
}`,...(R=(F=d.parameters)==null?void 0:F.docs)==null?void 0:R.source}}};var D,q,G;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, 280px)',
    gap: 24,
    paddingBottom: 180
  }}>
      <Select label="Default" options={operadores} placeholder="Seleccionar operador…" />
      <Select label="Filled" options={operadores} defaultValue="gg" />
      <Select label="Hover" options={operadores} placeholder="Seleccionar operador…" data-state="hover" />
      <Select label="Focus" options={operadores} placeholder="Seleccionar operador…" data-state="focus" />
      <Select label="Error" options={operadores} defaultValue="gg" error="Ya tiene un equipo asignado." />
      <Select label="Disabled" options={operadores} placeholder="Seleccionar operador…" disabled />
      <Select label="Read-only" options={operadores} defaultValue="gg" readOnly />
      <Select label="Open" options={operadores} defaultValue="gg" defaultOpen />
    </div>
}`,...(G=(q=p.parameters)==null?void 0:q.docs)==null?void 0:G.source}}};const P=["Default","Filled","Open","Error","Disabled","ReadOnly","Estados"];export{o as Default,n as Disabled,t as Error,p as Estados,l as Filled,s as Open,d as ReadOnly,P as __namedExportsOrder,w as default};
