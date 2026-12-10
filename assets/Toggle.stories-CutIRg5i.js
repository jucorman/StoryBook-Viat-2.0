import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as k}from"./dist-DH-M5T-F.js";import{T as h}from"./Toggle-BbcxQAjN.js";import{S as C}from"./StateGrid-CmXFTgR4.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";const q={title:"Átomos/Toggle",component:h,tags:["autodocs"],args:{label:"Mostrar capa de equipos",defaultChecked:!0,onChange:k()},parameters:{docs:{description:{component:'Interruptor On/Off · Figma **Toggle** (15:10).\n\nOn = pista naranja (`color/accent/orange`) con perilla a la derecha; Off = pista gris (`color/background/raised`) con borde y perilla a la izquierda. Se expone como `role="switch"` con `aria-checked`. Úsalo para cambios que se aplican de inmediato; para opciones que se confirman con un botón, usa Checkbox.'}}}},a={},r={args:{defaultChecked:!1}},s={args:{disabled:!0,defaultChecked:!1}},o={name:"Matriz de estados",parameters:{controls:{disable:!0}},render:()=>t.jsx(C,{columns:["On","Off","Hover","Focus","Disabled"],rows:["Toggle"],render:(x,e)=>t.jsx(h,{label:e,checked:e==="On",disabled:e==="Disabled","data-state":e.toLowerCase()})})};var n,c,d;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(d=(c=a.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var i,l,m;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    defaultChecked: false
  }
}`,...(m=(l=r.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var p,u,f;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultChecked: false
  }
}`,...(f=(u=s.parameters)==null?void 0:u.docs)==null?void 0:f.source}}};var g,b,O;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Matriz de estados',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <StateGrid columns={['On', 'Off', 'Hover', 'Focus', 'Disabled']} rows={['Toggle']} render={(_, state) => <Toggle label={state} checked={state === 'On'} disabled={state === 'Disabled'} data-state={state.toLowerCase()} />} />
}`,...(O=(b=o.parameters)==null?void 0:b.docs)==null?void 0:O.source}}};const E=["On","Off","Disabled","MatrizDeEstados"];export{s as Disabled,o as MatrizDeEstados,r as Off,a as On,E as __namedExportsOrder,q as default};
