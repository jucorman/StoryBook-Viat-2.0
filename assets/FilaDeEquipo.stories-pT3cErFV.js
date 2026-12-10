import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as S}from"./dist-DH-M5T-F.js";import{F as o}from"./FilaDeEquipo-qcM-yn3W.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./IconoEquipo-BfZKFQE1.js";import"./Badge-DhpCczyl.js";import"./Link-BuHIIpmA.js";import"./grip-vertical-B_Cipi8k.js";import"./createLucideIcon-My0-esmL.js";const P={title:"Moléculas/Fila de equipo",component:o,tags:["autodocs"],args:{nombre:"Dumper 31",tipo:"dumper",estado:"operativo",fila:"lista",onClick:S()},argTypes:{notificacion:{control:"object"}},decorators:[e=>a.jsx("div",{style:{width:288},children:a.jsx(e,{})})],parameters:{docs:{description:{component:`
Fila de un equipo en el Panel Equipos · Figma **Fila de equipo** (1065:95).

- **El punto da el estado, la forma da el tipo** (Indicador de estado 12 + Ícono de equipo).
- **Fila**: *Arrastrable* (grupo «Sin posicionar», con ⠿, se arrastra al mapa) · *Lista* (grupos con calle).
- **Estados**: Default · Hover · Activo (fondo hover + borde \`color/focus/ring\`).
- Opcionales: detalle (operador), sector, Badge de estado, **Cambiar operador** (solo Lista: reasigna sin mover el equipo) y **Punto de notificación** (número de novedades en las últimas 2 h, o *alerta* roja que pulsa si pasó a fuera de servicio).
- Nombre en Body XS/Medium (14 px) para que el encabezado del grupo mande.
        `}}}},r={args:{detalle:"M. Rojas",sector:"Norte"}},s={args:{estado:"sin-posicionar",fila:"arrastrable"}},t={name:"Con badge",args:{tipo:"jumbo",nombre:"Jumbo 09",estado:"estacionado",mostrarBadge:!0}},i={name:"Cambiar operador",args:{tipo:"lhd",nombre:"LHD 04",detalle:"A. Noa",onCambiarOperador:S()}},n={parameters:{controls:{disable:!0}},render:()=>a.jsxs("div",{style:{display:"grid",gap:4},children:[a.jsx(o,{nombre:"Dumper 12",tipo:"dumper",estado:"operativo",detalle:"J. Soto",notificacion:2}),a.jsx(o,{nombre:"Jumbo 02",tipo:"jumbo",estado:"fuera-de-servicio",detalle:"Falla hidráulica",notificacion:"alerta"})]})},p={parameters:{controls:{disable:!0}},decorators:[e=>a.jsx(e,{})],render:()=>a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"90px repeat(3, 288px)",gap:12,alignItems:"center"},children:[a.jsx("span",{}),["Default","Hover","Activo"].map(e=>a.jsx("span",{className:"t-mono-label",style:{color:"var(--color-text-secundary)"},children:e},e)),["arrastrable","lista"].map(e=>a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"t-mono-label",style:{color:"var(--color-text-secundary)"},children:e},e),a.jsx(o,{nombre:"Dumper 31",tipo:"dumper",estado:"sin-posicionar",fila:e}),a.jsx(o,{nombre:"Dumper 31",tipo:"dumper",estado:"sin-posicionar",fila:e,"data-state":"hover"}),a.jsx(o,{nombre:"Dumper 31",tipo:"dumper",estado:"sin-posicionar",fila:e,activa:!0})]}))]})};var d,l,c;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    detalle: 'M. Rojas',
    sector: 'Norte'
  }
}`,...(c=(l=r.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var m,u,b;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    estado: 'sin-posicionar',
    fila: 'arrastrable'
  }
}`,...(b=(u=s.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};var g,f,v;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Con badge',
  args: {
    tipo: 'jumbo',
    nombre: 'Jumbo 09',
    estado: 'estacionado',
    mostrarBadge: true
  }
}`,...(v=(f=t.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var x,j,y;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Cambiar operador',
  args: {
    tipo: 'lhd',
    nombre: 'LHD 04',
    detalle: 'A. Noa',
    onCambiarOperador: fn()
  }
}`,...(y=(j=i.parameters)==null?void 0:j.docs)==null?void 0:y.source}}};var D,h,F;n.parameters={...n.parameters,docs:{...(D=n.parameters)==null?void 0:D.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 4
  }}>
      <FilaDeEquipo nombre="Dumper 12" tipo="dumper" estado="operativo" detalle="J. Soto" notificacion={2} />
      <FilaDeEquipo nombre="Jumbo 02" tipo="jumbo" estado="fuera-de-servicio" detalle="Falla hidráulica" notificacion="alerta" />
    </div>
}`,...(F=(h=n.parameters)==null?void 0:h.docs)==null?void 0:F.source}}};var q,C,E;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '90px repeat(3, 288px)',
    gap: 12,
    alignItems: 'center'
  }}>
      <span />
      {['Default', 'Hover', 'Activo'].map(s => <span key={s} className="t-mono-label" style={{
      color: 'var(--color-text-secundary)'
    }}>{s}</span>)}
      {(['arrastrable', 'lista'] as const).map(f => <>
          <span key={f} className="t-mono-label" style={{
        color: 'var(--color-text-secundary)'
      }}>{f}</span>
          <FilaDeEquipo nombre="Dumper 31" tipo="dumper" estado="sin-posicionar" fila={f} />
          <FilaDeEquipo nombre="Dumper 31" tipo="dumper" estado="sin-posicionar" fila={f} data-state="hover" />
          <FilaDeEquipo nombre="Dumper 31" tipo="dumper" estado="sin-posicionar" fila={f} activa />
        </>)}
    </div>
}`,...(E=(C=p.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};const _=["Lista","Arrastrable","ConBadge","CambiarOperador","Notificaciones","Estados"];export{s as Arrastrable,i as CambiarOperador,t as ConBadge,p as Estados,r as Lista,n as Notificaciones,_ as __namedExportsOrder,P as default};
