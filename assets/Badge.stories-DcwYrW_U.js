import{j as i}from"./jsx-runtime-Cf8x2fCZ.js";import{B as O}from"./Badge-DhpCczyl.js";import"./index-yBjzXJbu.js";const w={title:"Átomos/Badge",component:O,tags:["autodocs"],args:{status:"operativo"},argTypes:{status:{control:"select",options:["operativo","estacionado","fuera-de-servicio","sin-posicionar","pendiente"]},children:{control:"text"}},parameters:{docs:{description:{component:"Chip de estado de equipo/recurso en VIAT · Figma **Badge** (25:48).\n\nOperativo (verde), Estacionado (ámbar), Fuera de servicio (rojo); Sin posicionar y Pendiente en neutro. Colores desde `color/etiquetas/*`. El color nunca es la única señal: siempre acompaña un texto."}}}},e={},s={args:{status:"estacionado"}},a={name:"Fuera de servicio",args:{status:"fuera-de-servicio"}},o={name:"Sin posicionar",args:{status:"sin-posicionar"}},r={args:{status:"pendiente"}},t={name:"Todos los estados",parameters:{controls:{disable:!0}},render:()=>i.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap"},children:["operativo","estacionado","fuera-de-servicio","sin-posicionar","pendiente"].map(n=>i.jsx(O,{status:n},n))})};var c,d,p;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(p=(d=e.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var u,m,l;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    status: 'estacionado'
  }
}`,...(l=(m=s.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var g,v,S;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Fuera de servicio',
  args: {
    status: 'fuera-de-servicio'
  }
}`,...(S=(v=a.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var f,x,E;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Sin posicionar',
  args: {
    status: 'sin-posicionar'
  }
}`,...(E=(x=o.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};var y,B,F;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    status: 'pendiente'
  }
}`,...(F=(B=r.parameters)==null?void 0:B.docs)==null?void 0:F.source}}};var T,j,P;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Todos los estados',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap'
  }}>
      {(['operativo', 'estacionado', 'fuera-de-servicio', 'sin-posicionar', 'pendiente'] as BadgeStatus[]).map(s => <Badge key={s} status={s} />)}
    </div>
}`,...(P=(j=t.parameters)==null?void 0:j.docs)==null?void 0:P.source}}};const C=["Operativo","Estacionado","FueraDeServicio","SinPosicionar","Pendiente","TodosLosEstados"];export{s as Estacionado,a as FueraDeServicio,e as Operativo,r as Pendiente,o as SinPosicionar,t as TodosLosEstados,C as __namedExportsOrder,w as default};
