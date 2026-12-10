import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as h}from"./dist-DH-M5T-F.js";import{R as j}from"./RielDeZanjas-DGyOPg32.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Tooltip-B2eS1TPS.js";const z={title:"Moléculas/Riel de zanjas",component:j,tags:["autodocs"],args:{total:24,defaultValue:[4,12],label:"Tramo a bloquear",onChange:h()},decorators:[e=>a.jsx("div",{style:{width:320},children:a.jsx(e,{})})],parameters:{docs:{description:{component:`
Selector de rango sobre zanjas ordenadas (Z1…Zn) · Figma **Riel de zanjas** (1396:159) y **Tirador** (1395:31).

- **Pista + marcas + tramo + 2 tiradores**. El número de zanjas es dinámico (\`total\`).
- Los tiradores se **ajustan a la zanja más cercana**. Al hacer clic en la pista se mueve el tirador más cercano.
- Tooltip **«Zanja N»** sobre el tirador activo en hover, foco o arrastre.
- **Tirador**: área de 24×24 con el centro como ancla. El círculo crece en Hover (16) y Arrastrando (18 + halo); Focus muestra el anillo de foco.
- **Teclado**: Tab entre tiradores, ←/→ mueven una zanja, RePág/AvPág cinco, Inicio/Fin a los extremos. Cada tirador es un \`role="slider"\` con \`aria-valuetext="Zanja N"\`.
- «Desde» siempre queda antes que «Hasta» (mínimo un tramo).
        `}}}},r={},o={name:"Calle completa",args:{defaultValue:[1,24]}},s={name:"Un tramo (Z4–Z5)",args:{defaultValue:[4,5]}},t={parameters:{controls:{disable:!0}},decorators:[e=>a.jsx(e,{})],render:()=>a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 320px)",gap:"16px 40px"},children:[["Reposo",void 0],["Hover",{tirador:1,estado:"hover"}],["Focus",{tirador:1,estado:"focus"}],["Arrastrando",{tirador:1,estado:"arrastrando"}]].map(([e,y])=>a.jsxs("div",{children:[a.jsx("span",{className:"t-mono-label",style:{color:"var(--color-text-secundary)"},children:e}),a.jsx(j,{total:24,defaultValue:[4,12],"data-state":y})]},e))})};var n,d,l;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(l=(d=r.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};var c,i,m;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Calle completa',
  args: {
    defaultValue: [1, 24]
  }
}`,...(m=(i=o.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var p,u,g;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Un tramo (Z4–Z5)',
  args: {
    defaultValue: [4, 5]
  }
}`,...(g=(u=s.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var v,x,f;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 320px)',
    gap: '16px 40px'
  }}>
      {([['Reposo', undefined], ['Hover', {
      tirador: 1,
      estado: 'hover'
    }], ['Focus', {
      tirador: 1,
      estado: 'focus'
    }], ['Arrastrando', {
      tirador: 1,
      estado: 'arrastrando'
    }]] as const).map(([n, s]) => <div key={n}>
          <span className="t-mono-label" style={{
        color: 'var(--color-text-secundary)'
      }}>{n}</span>
          <RielDeZanjas total={24} defaultValue={[4, 12]} data-state={s} />
        </div>)}
    </div>
}`,...(f=(x=t.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};const E=["Default","CalleCompleta","UnTramo","Estados"];export{o as CalleCompleta,r as Default,t as Estados,s as UnTramo,E as __namedExportsOrder,z as default};
