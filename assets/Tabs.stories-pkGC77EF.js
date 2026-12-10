import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as b}from"./dist-DH-M5T-F.js";import{T as v,a as g}from"./Tabs-B_-AwwzL.js";import{S as f}from"./StateGrid-CmXFTgR4.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";const E={title:"Moléculas/Tabs",component:v,tags:["autodocs"],args:{"aria-label":"Perfil de acceso",items:[{value:"lectura",label:"Lectura"},{value:"supervisor",label:"Supervisor"},{value:"admin",label:"Administrador",disabled:!0}],onChange:b()},argTypes:{items:{control:"object"}},parameters:{docs:{description:{component:'Pestañas con indicador naranja de 2px bajo la activa · Figma **Tab** (105:36).\n\nPatrón ARIA *tablist*: solo la pestaña activa recibe Tab; ←/→ se mueven entre pestañas y las activan, Inicio/Fin van a los extremos. Si los ítems traen `content`, se renderizan los paneles (`role="tabpanel"`).'}}}},a={},s={name:"Con paneles",args:{items:[{value:"equipos",label:"Equipos",content:e.jsx("p",{className:"t-body-sm-regular",children:"12 equipos en terreno."})},{value:"eventos",label:"Eventos",content:e.jsx("p",{className:"t-body-sm-regular",children:"3 eventos activos."})},{value:"historial",label:"Historial",content:e.jsx("p",{className:"t-body-sm-regular",children:"Sin cambios en las últimas 24 h."})}]}},r={name:"Matriz de estados",parameters:{controls:{disable:!0}},render:()=>e.jsx(f,{columns:["Default","Hover","Active","Focus","Disabled"],rows:["Tab"],render:(S,t)=>e.jsx(g,{label:t==="Active"?"Lectura":t==="Disabled"?"Administrador":"Supervisor",state:t.toLowerCase()})})};var o,n,l;a.parameters={...a.parameters,docs:{...(o=a.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(l=(n=a.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};var i,c,m;s.parameters={...s.parameters,docs:{...(i=s.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Con paneles',
  args: {
    items: [{
      value: 'equipos',
      label: 'Equipos',
      content: <p className="t-body-sm-regular">12 equipos en terreno.</p>
    }, {
      value: 'eventos',
      label: 'Eventos',
      content: <p className="t-body-sm-regular">3 eventos activos.</p>
    }, {
      value: 'historial',
      label: 'Historial',
      content: <p className="t-body-sm-regular">Sin cambios en las últimas 24 h.</p>
    }]
  }
}`,...(m=(c=s.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var d,p,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Matriz de estados',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <StateGrid columns={['Default', 'Hover', 'Active', 'Focus', 'Disabled']} rows={['Tab']} render={(_, s) => <TabPreview label={s === 'Active' ? 'Lectura' : s === 'Disabled' ? 'Administrador' : 'Supervisor'} state={s.toLowerCase() as 'default'} />} />
}`,...(u=(p=r.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};const C=["Default","ConPaneles","MatrizDeEstados"];export{s as ConPaneles,a as Default,r as MatrizDeEstados,C as __namedExportsOrder,E as default};
