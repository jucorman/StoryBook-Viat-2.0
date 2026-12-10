import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{P as n}from"./Popover-98_k1NNG.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";const P={title:"Moléculas/Popover",component:n,tags:["autodocs"],args:{variante:"info",punta:"top",titulo:"Nivel de acarreo",children:"Indica la carga de trabajo del turno actual. Verde = bajo, ámbar = medio, rojo = alto."},argTypes:{children:{control:"text"},titulo:{control:"text"}},parameters:{docs:{description:{component:`
Superficie flotante · Figma **Popover** (226:4).

- **info**: globo explicativo compacto (220px, fondo \`color/background/raised\`), con título y texto. Es la base de los popovers informativos.
- **panel**: contenedor de los popovers de acción (Tramo, Acopio, Elegir estado). Fondo de superficie, radio 12 y padding 16.
- **Punta** opcional hacia el elemento de origen, en cualquiera de los cuatro lados; \`puntaOffset\` la mueve a lo largo del lado.
- Sombra \`Elevation/Popover\`.

El componente es solo la superficie: el anclaje al mapa o a un botón lo resuelve quien lo usa.
        `}}}},a={},r={parameters:{controls:{disable:!0}},render:()=>o.jsx("div",{style:{display:"flex",gap:40,flexWrap:"wrap",padding:16},children:["top","bottom","left","right"].map(e=>o.jsx(n,{punta:e,titulo:`Punta ${e}`,children:"Señala al elemento que abrió el popover."},e))})},t={args:{variante:"panel",punta:void 0,titulo:void 0,children:void 0},render:e=>o.jsxs(n,{...e,children:[o.jsx("p",{className:"t-body-sm-medium",style:{margin:0},children:"Contenido del panel"}),o.jsx("p",{className:"t-body-xs-regular",style:{margin:0,color:"var(--color-text-secundary)"},children:"Se usa como base de Popover · Tramo, Acopio y Elegir estado."})]})};var s,l,i;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:"{}",...(i=(l=a.parameters)==null?void 0:l.docs)==null?void 0:i.source}}};var p,d,c;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 40,
    flexWrap: 'wrap',
    padding: 16
  }}>
      {(['top', 'bottom', 'left', 'right'] as const).map(p => <Popover key={p} punta={p} titulo={\`Punta \${p}\`}>
          Señala al elemento que abrió el popover.
        </Popover>)}
    </div>
}`,...(c=(d=r.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var m,u,g;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    variante: 'panel',
    punta: undefined,
    titulo: undefined,
    children: undefined
  },
  render: args => <Popover {...args}>
      <p className="t-body-sm-medium" style={{
      margin: 0
    }}>Contenido del panel</p>
      <p className="t-body-xs-regular" style={{
      margin: 0,
      color: 'var(--color-text-secundary)'
    }}>
        Se usa como base de Popover · Tramo, Acopio y Elegir estado.
      </p>
    </Popover>
}`,...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};const h=["Info","Puntas","Panel"];export{a as Info,t as Panel,r as Puntas,h as __namedExportsOrder,P as default};
