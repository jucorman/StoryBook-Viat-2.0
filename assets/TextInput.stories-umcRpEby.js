import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as L}from"./dist-DH-M5T-F.js";import{r as $}from"./index-G8LIXM5I.js";import{F as M}from"./Field-Cn0S9STa.js";import{c as k}from"./control.module-CrReD9Vi.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";const A="_input_tnl8o_1",G={input:A},a=$.forwardRef(function({label:R,optional:D,helper:F,error:C,className:N,id:O,disabled:p,readOnly:V,..._},B){return e.jsx(M,{label:R,optional:D,helper:F,error:C,disabled:p,className:N,id:O,children:({id:H,describedBy:w,invalid:z})=>e.jsx("input",{ref:B,id:H,className:`${k.control} ${G.input}`,disabled:p,readOnly:V,"aria-invalid":z||void 0,"aria-describedby":w,..._})})});a.__docgenInfo={description:"Campo de texto de una línea (40px). Con `label`/`helper`/`error` se renderiza como\nText Field: Label + campo + Helper.\nFigma: `Text Field` (654:82) con `Text Input` anidado.",methods:[],displayName:"TextInput",props:{className:{required:!1,tsType:{name:"string"},description:"Clase del contenedor (Field)."}},composes:["Omit"]};const Z={title:"Moléculas/Text Input",component:a,tags:["autodocs"],args:{label:"Número de equipo",optional:!0,placeholder:"ej. Pala 18",helper:"Escribe el número que aparece en el equipo.",onChange:L()},argTypes:{label:{control:"text"},helper:{control:"text"},error:{control:"text"}},decorators:[r=>e.jsx("div",{style:{width:280},children:e.jsx(r,{})})],parameters:{docs:{description:{component:`
Campo de texto de una línea (40px) · Figma **Text Field** (654:82).

Se compone de **Label + campo + Helper**. Sin \`label\` ni \`helper\` es solo el campo (Figma: *Text Input*).

**Estados**
- **Error**: el valor se mantiene en color primario; borde y mensaje en danger, con ícono de alerta. El mensaje repite el valor en negrita, recortado a ~20 caracteres: «No encontramos el equipo **Pala 81**. Revisa el número.». Si el campo está vacío: «Ingresa un número de equipo».
- **Disabled**: placeholder atenuado; usa el helper para explicar el motivo.
- **Read-only**: sin borde, solo la superficie.

El helper y el error quedan enlazados al campo con \`aria-describedby\`, y el error se anuncia con \`aria-live\`.
        `}}}},o={},l={args:{defaultValue:"Pala 81",error:e.jsxs(e.Fragment,{children:["No encontramos el equipo ",e.jsx("b",{children:"Pala 81"}),". Revisa el número."]})}},s={args:{disabled:!0,helper:"Disponible cuando elijas un turno."}},n={name:"Read-only",args:{readOnly:!0,defaultValue:"Pala 18",helper:void 0}},t={name:"Solo campo (sin label)",args:{label:void 0,helper:void 0,optional:!1,placeholder:"Buscar equipo (ej. Pala 18)","aria-label":"Buscar equipo"}},d={parameters:{layout:"padded",controls:{disable:!0}},decorators:[r=>e.jsx(r,{})],render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, 280px)",gap:24},children:[e.jsx(a,{label:"Default",placeholder:"ej. Pala 18",helper:"Escribe el número que aparece en el equipo."}),e.jsx(a,{label:"Hover",placeholder:"ej. Pala 18","data-state":"hover"}),e.jsx(a,{label:"Focus",placeholder:"ej. Pala 18","data-state":"focus"}),e.jsx(a,{label:"Error",defaultValue:"Pala 81",error:e.jsxs(e.Fragment,{children:["No encontramos el equipo ",e.jsx("b",{children:"Pala 81"}),". Revisa el número."]})}),e.jsx(a,{label:"Disabled",placeholder:"ej. Pala 18",disabled:!0,helper:"Disponible cuando elijas un turno."}),e.jsx(a,{label:"Read-only",defaultValue:"Pala 18",readOnly:!0})]})};var i,c,u;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(u=(c=o.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};var m,b,x;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    defaultValue: 'Pala 81',
    error: <>
        No encontramos el equipo <b>Pala 81</b>. Revisa el número.
      </>
  }
}`,...(x=(b=l.parameters)==null?void 0:b.docs)==null?void 0:x.source}}};var h,f,j;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    disabled: true,
    helper: 'Disponible cuando elijas un turno.'
  }
}`,...(j=(f=s.parameters)==null?void 0:f.docs)==null?void 0:j.source}}};var g,y,P;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Read-only',
  args: {
    readOnly: true,
    defaultValue: 'Pala 18',
    helper: undefined
  }
}`,...(P=(y=n.parameters)==null?void 0:y.docs)==null?void 0:P.source}}};var v,q,T;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Solo campo (sin label)',
  args: {
    label: undefined,
    helper: undefined,
    optional: false,
    placeholder: 'Buscar equipo (ej. Pala 18)',
    'aria-label': 'Buscar equipo'
  }
}`,...(T=(q=t.parameters)==null?void 0:q.docs)==null?void 0:T.source}}};var E,S,I;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, 280px)',
    gap: 24
  }}>
      <TextInput label="Default" placeholder="ej. Pala 18" helper="Escribe el número que aparece en el equipo." />
      <TextInput label="Hover" placeholder="ej. Pala 18" data-state="hover" />
      <TextInput label="Focus" placeholder="ej. Pala 18" data-state="focus" />
      <TextInput label="Error" defaultValue="Pala 81" error={<>No encontramos el equipo <b>Pala 81</b>. Revisa el número.</>} />
      <TextInput label="Disabled" placeholder="ej. Pala 18" disabled helper="Disponible cuando elijas un turno." />
      <TextInput label="Read-only" defaultValue="Pala 18" readOnly />
    </div>
}`,...(I=(S=d.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};const ee=["Default","Error","Disabled","ReadOnly","SoloCampo","Estados"];export{o as Default,s as Disabled,l as Error,d as Estados,n as ReadOnly,t as SoloCampo,ee as __namedExportsOrder,Z as default};
