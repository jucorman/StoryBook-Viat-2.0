import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as o}from"./dist-DH-M5T-F.js";import{s as T,F as h,a as d,c as k,b as S,M as z,T as a}from"./datos-BFOdca57.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./triangle-alert-Du4ufqSq.js";import"./createLucideIcon-My0-esmL.js";import"./chevron-down-BYD9qMRS.js";import"./chevron-right-oOeKGYwk.js";const G={title:"Moléculas/Vista general",parameters:{docs:{description:{component:"Moléculas del Panel Vista general (Figma 807:10)."}}}},r={name:"Tarjeta de estado",render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 140px)",gap:8},children:[e.jsx(a,{estado:"operativo",valor:33,onClick:o()}),e.jsx(a,{estado:"estacionado",valor:8,onClick:o()}),e.jsx(a,{estado:"fuera-de-servicio",valor:4,onClick:o()}),e.jsx(a,{estado:"sin-posicionar",valor:3,onClick:o()}),e.jsx(a,{estado:"operativo",valor:33,activa:!0}),e.jsx(a,{estado:"estacionado",valor:0}),e.jsx(a,{estado:"fuera-de-servicio",valor:0}),e.jsx(a,{estado:"sin-posicionar",valor:0})]})},t={name:"Fila de cambio",render:()=>e.jsx("ul",{style:{width:288,listStyle:"none",padding:0,margin:0},children:k.slice(0,3).map(s=>e.jsx(S,{cambio:s,onClick:o()},s.id))})},i={name:"Fila colapsable",render:()=>e.jsxs("div",{style:{width:288},children:[e.jsx(d,{titulo:"Eventos activos",resumen:"2 bloqueos · L3 en mantención",children:e.jsx("p",{style:{margin:0,fontSize:12},children:"Contenido de la sección"})}),e.jsx(d,{titulo:"Eventos activos",resumen:"2 bloqueos · L3 en mantención",defaultAbierta:!0,children:e.jsx("p",{style:{margin:0,fontSize:12},children:"Contenido de la sección"})})]})},n={name:"Fila de barra",render:()=>e.jsx("div",{style:{width:288,display:"flex",flexDirection:"column",gap:12,paddingTop:28},children:T.map(s=>e.jsx(h,{datos:s,onClick:o()},s.sector))})},l={name:"Matriz sector × estado",render:()=>e.jsx(z,{sectores:T,onCelda:o()})};var c,m,p;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Tarjeta de estado',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 140px)',
    gap: 8
  }}>
      <TarjetaDeEstado estado="operativo" valor={33} onClick={fn()} />
      <TarjetaDeEstado estado="estacionado" valor={8} onClick={fn()} />
      <TarjetaDeEstado estado="fuera-de-servicio" valor={4} onClick={fn()} />
      <TarjetaDeEstado estado="sin-posicionar" valor={3} onClick={fn()} />
      <TarjetaDeEstado estado="operativo" valor={33} activa />
      <TarjetaDeEstado estado="estacionado" valor={0} />
      <TarjetaDeEstado estado="fuera-de-servicio" valor={0} />
      <TarjetaDeEstado estado="sin-posicionar" valor={0} />
    </div>
}`,...(p=(m=r.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var u,v,j;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Fila de cambio',
  render: () => <ul style={{
    width: 288,
    listStyle: 'none',
    padding: 0,
    margin: 0
  }}>{d.cambios.slice(0, 3).map(c => <FilaDeCambio key={c.id} cambio={c} onClick={fn()} />)}</ul>
}`,...(j=(v=t.parameters)==null?void 0:v.docs)==null?void 0:j.source}}};var C,x,b;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Fila colapsable',
  render: () => <div style={{
    width: 288
  }}>
      <FilaColapsable titulo="Eventos activos" resumen="2 bloqueos · L3 en mantención"><p style={{
        margin: 0,
        fontSize: 12
      }}>Contenido de la sección</p></FilaColapsable>
      <FilaColapsable titulo="Eventos activos" resumen="2 bloqueos · L3 en mantención" defaultAbierta><p style={{
        margin: 0,
        fontSize: 12
      }}>Contenido de la sección</p></FilaColapsable>
    </div>
}`,...(b=(x=i.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var f,g,y;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Fila de barra',
  render: () => <div style={{
    width: 288,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    paddingTop: 28
  }}>{d.sectores.map(s => <FilaDeBarra key={s.sector} datos={s} onClick={fn()} />)}</div>
}`,...(y=(g=n.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var D,E,F;l.parameters={...l.parameters,docs:{...(D=l.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Matriz sector × estado',
  render: () => <MatrizSectorEstado sectores={d.sectores} onCelda={fn()} />
}`,...(F=(E=l.parameters)==null?void 0:E.docs)==null?void 0:F.source}}};const H=["TarjetasDeEstado","FilasDeCambio","Colapsable","Barras","Matriz"];export{n as Barras,i as Colapsable,t as FilasDeCambio,l as Matriz,r as TarjetasDeEstado,H as __namedExportsOrder,G as default};
