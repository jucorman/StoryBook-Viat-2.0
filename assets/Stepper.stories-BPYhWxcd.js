import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as M}from"./dist-DH-M5T-F.js";import{S as y}from"./Stepper-BrwyAj9P.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./minus-Be8-jlgz.js";import"./createLucideIcon-My0-esmL.js";import"./plus-B4v5nAa-.js";const q={title:"Moléculas/Stepper",component:y,tags:["autodocs"],args:{"aria-label":"Desde (zanja)",defaultValue:12,min:1,max:40,onChange:M()},parameters:{docs:{description:{component:`
Selector numérico − / + · Figma **Stepper** (1391:126161). Se usa en *Popover · Tramo* para Desde/Hasta (zanjas).

- El valor se puede **editar escribiendo**; se ajusta al rango al salir del campo o con Enter.
- **Teclado**: ↑↓ suman o restan \`step\`, RePág/AvPág de a 10, Inicio/Fin van al mínimo y máximo.
- **Mín / Máx**: en el primer valor se deshabilita «−» y en el último «+».
- El campo tiene \`role="spinbutton"\` con \`aria-valuenow/min/max\`. Los botones quedan fuera del orden de tabulación porque el teclado ya cubre lo mismo.
        `}}}},a={},r={name:"Mín",args:{defaultValue:1}},s={name:"Máx",args:{defaultValue:40}},o={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{style:{display:"flex",gap:24,flexWrap:"wrap",alignItems:"center"},children:[["Default",{}],["Hover",{"data-state":"hover"}],["Focus",{"data-state":"focus"}],["Mín",{defaultValue:1}],["Máx",{defaultValue:40}]].map(([t,b])=>e.jsxs("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[e.jsx("span",{className:"t-mono-label",style:{color:"var(--color-text-secundary)"},children:t}),e.jsx(y,{"aria-label":`Ejemplo ${t}`,defaultValue:12,min:1,max:40,...b})]},t))})};var n,l,m;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(m=(l=a.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var i,p,c;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Mín',
  args: {
    defaultValue: 1
  }
}`,...(c=(p=r.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var d,u,f;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Máx',
  args: {
    defaultValue: 40
  }
}`,...(f=(u=s.parameters)==null?void 0:u.docs)==null?void 0:f.source}}};var x,g,v;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 24,
    flexWrap: 'wrap',
    alignItems: 'center'
  }}>
      {[['Default', {}], ['Hover', {
      'data-state': 'hover' as const
    }], ['Focus', {
      'data-state': 'focus' as const
    }], ['Mín', {
      defaultValue: 1
    }], ['Máx', {
      defaultValue: 40
    }]].map(([nombre, props]) => <div key={nombre as string} style={{
      display: 'grid',
      gap: 8,
      justifyItems: 'start'
    }}>
          <span className="t-mono-label" style={{
        color: 'var(--color-text-secundary)'
      }}>{nombre as string}</span>
          <Stepper aria-label={\`Ejemplo \${nombre}\`} defaultValue={12} min={1} max={40} {...props as object} />
        </div>)}
    </div>
}`,...(v=(g=o.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};const z=["Default","Minimo","Maximo","Estados"];export{a as Default,o as Estados,s as Maximo,r as Minimo,z as __namedExportsOrder,q as default};
