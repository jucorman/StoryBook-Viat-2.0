import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as h}from"./dist-DH-M5T-F.js";import{L as t}from"./LeyendaDeEstados-Bm4Mxqlx.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./grip-vertical-B_Cipi8k.js";import"./createLucideIcon-My0-esmL.js";const A={title:"Moléculas/Leyenda de estados",component:t,tags:["autodocs"],args:{fueraDeServicio:4,estacionados:8,operativos:33,mostrarNota:!0},parameters:{docs:{description:{component:"\nLeyenda flotante del mapa · Figma **Leyenda de estados** (1432:55).\n\n- Ordenada por **urgencia**: Fuera de servicio primero y en rojo. Los puntos usan los mismos tokens que el marcador de equipo (`color/marker/*`).\n- La nota marca los equipos con **cambios recientes** (< 2 h).\n- Con `arrastrable`, se toma desde el **encabezado** (asa ⠿) para no competir con el paneo del mapa. Al soltar se ajusta a la **esquina más cercana** con 16px de margen. Guarda la posición por usuario con `esquina` + `onEsquinaChange`.\n- **Teclado**: el asa es un botón; las flechas mueven la leyenda entre esquinas.\n- **Hover**: borde + asa oscura · **Arrastrando**: sombra Popover.\n        "}}}},r={},s={name:"Sin nota",args:{mostrarNota:!1}},o={name:"Arrastrable sobre el mapa",args:{arrastrable:!0,onEsquinaChange:h()},render:e=>a.jsx("div",{style:{position:"relative",width:720,height:420,borderRadius:12,background:"repeating-linear-gradient(45deg, var(--color-background-canvas) 0 18px, var(--color-background-surface) 18px 36px)"},children:a.jsx(t,{...e})})},n={parameters:{controls:{disable:!0}},render:()=>a.jsx("div",{style:{display:"flex",gap:32,padding:24,alignItems:"flex-start"},children:[["Default",void 0],["Hover","hover"],["Arrastrando","arrastrando"]].map(([e,y])=>a.jsxs("div",{style:{display:"grid",gap:8},children:[a.jsx("span",{className:"t-mono-label",style:{color:"var(--color-text-secundary)"},children:e}),a.jsx(t,{fueraDeServicio:4,estacionados:8,operativos:33,"data-state":y})]},e))})};var d,i,c;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(c=(i=r.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var l,p,m;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Sin nota',
  args: {
    mostrarNota: false
  }
}`,...(m=(p=s.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,g,v;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Arrastrable sobre el mapa',
  args: {
    arrastrable: true,
    onEsquinaChange: fn()
  },
  render: args => <div style={{
    position: 'relative',
    width: 720,
    height: 420,
    borderRadius: 12,
    background: 'repeating-linear-gradient(45deg, var(--color-background-canvas) 0 18px, var(--color-background-surface) 18px 36px)'
  }}>
      <LeyendaDeEstados {...args} />
    </div>
}`,...(v=(g=o.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var b,f,x;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 32,
    padding: 24,
    alignItems: 'flex-start'
  }}>
      {([['Default', undefined], ['Hover', 'hover'], ['Arrastrando', 'arrastrando']] as const).map(([n, s]) => <div key={n} style={{
      display: 'grid',
      gap: 8
    }}>
          <span className="t-mono-label" style={{
        color: 'var(--color-text-secundary)'
      }}>{n}</span>
          <LeyendaDeEstados fueraDeServicio={4} estacionados={8} operativos={33} data-state={s} />
        </div>)}
    </div>
}`,...(x=(f=n.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};const C=["Default","SinNota","SobreElMapa","Estados"];export{r as Default,n as Estados,s as SinNota,o as SobreElMapa,C as __namedExportsOrder,A as default};
