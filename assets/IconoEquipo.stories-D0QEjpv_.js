import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{I as u,n as t}from"./IconoEquipo-BfZKFQE1.js";import"./index-yBjzXJbu.js";const b={title:"Átomos/Ícono de equipo",component:u,tags:["autodocs"],args:{tipo:"dumper",estado:"operativo"},parameters:{docs:{description:{component:"\nIlustración 3D de cada tipo de equipo · Figma `dumper-3d_xs`, `jumbo-3d_xs`, `lhd-3d_xs` (página *Marker*).\n\nEl color de la carrocería indica el estado; el punto de la fila (Indicador de estado) lo refuerza para quien no distingue colores.\nLos SVG se exportaron tal cual de Figma (`src/assets/equipos`). `height` escala la ilustración manteniendo la proporción.\n        "}}}},s={},i=["sin-posicionar","operativo","estacionado","fuera-de-servicio"],o={parameters:{controls:{disable:!0}},render:()=>a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"80px repeat(4, 120px)",gap:16,alignItems:"center"},children:[a.jsx("span",{}),i.map(e=>a.jsx("span",{className:"t-mono-label",style:{color:"var(--color-text-secundary)"},children:e},e)),Object.keys(t).map(e=>a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"t-body-xs-medium",children:t[e]},e),i.map(r=>a.jsx(u,{tipo:e,estado:r,height:32},e+r))]}))]})};var p,n,d;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(d=(n=s.parameters)==null?void 0:n.docs)==null?void 0:d.source}}};var c,l,m;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '80px repeat(4, 120px)',
    gap: 16,
    alignItems: 'center'
  }}>
      <span />
      {estados.map(e => <span key={e} className="t-mono-label" style={{
      color: 'var(--color-text-secundary)'
    }}>{e}</span>)}
      {(Object.keys(nombresDeEquipo) as TipoEquipo[]).map(t => <>
          <span key={t} className="t-body-xs-medium">{nombresDeEquipo[t]}</span>
          {estados.map(e => <IconoEquipo key={t + e} tipo={t} estado={e} height={32} />)}
        </>)}
    </div>
}`,...(m=(l=o.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};const h=["Default","Matriz"];export{s as Default,o as Matriz,h as __namedExportsOrder,b as default};
