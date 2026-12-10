import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as h}from"./dist-DH-M5T-F.js";import{L as u}from"./Link-BuHIIpmA.js";import{S as g}from"./StateGrid-CmXFTgR4.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";const Z={title:"Átomos/Enlace",component:u,tags:["autodocs"],args:{children:"Bloquear calle completa",onClick:h()},parameters:{docs:{description:{component:"Acción secundaria en texto, sin botón · Figma **Enlace** (1395:38).\n\nEl texto es siempre un verbo: «Bloquear calle completa», «Volver a Z4–Z12». Hover con fondo suave (`color/card/bg-hover`); foco con anillo de 2px. Con `href` se renderiza como `<a>`; sin `href`, como `<button>`."}}}},e={},r={name:"Como enlace (href)",args:{href:"#",children:"Volver a Z4–Z12"}},o={name:"Matriz de estados",parameters:{controls:{disable:!0}},render:()=>a.jsx(g,{columns:["Default","Hover","Focus"],rows:["Enlace"],render:(v,f)=>a.jsx(u,{"data-state":f.toLowerCase(),children:"Bloquear calle completa"})})};var s,t,n;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:"{}",...(n=(t=e.parameters)==null?void 0:t.docs)==null?void 0:n.source}}};var c,l,m;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Como enlace (href)',
  args: {
    href: '#',
    children: 'Volver a Z4–Z12'
  }
}`,...(m=(l=r.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var i,d,p;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Matriz de estados',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <StateGrid columns={['Default', 'Hover', 'Focus']} rows={['Enlace']} render={(_, state) => <Link data-state={state.toLowerCase()}>Bloquear calle completa</Link>} />
}`,...(p=(d=o.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};const z=["Default","ComoAncla","MatrizDeEstados"];export{r as ComoAncla,e as Default,o as MatrizDeEstados,z as __namedExportsOrder,Z as default};
