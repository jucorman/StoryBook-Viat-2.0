import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as t}from"./dist-DH-M5T-F.js";import{P as y,O as f}from"./PopoverElegirEstado-BpB-GgeQ.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Popover-98_k1NNG.js";import"./Button-CvyGxF7-.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./chevron-right-oOeKGYwk.js";import"./createLucideIcon-My0-esmL.js";import"./popoverParts.module-BTi2Kj0w.js";const R={title:"Organismos/Popover · Elegir estado",component:y,tags:["autodocs"],args:{equipo:"Jumbo 09",ruta:"Soltado en Calle 14",onElegir:t(),onCancel:t()},decorators:[e=>a.jsx("div",{style:{paddingLeft:12},children:a.jsx(e,{})})],parameters:{docs:{description:{component:`
Aparece al **soltar un equipo en una calle** (manual, slides 22 y 24) · Figma **Popover · Elegir estado** (1607:128).

- **Al soltar**: tres estados — Asignar (operativo), Fuera de servicio y Estacionar.
- **Reposicionar**: muestra la ruta (calle actual → nueva) y ofrece primero **«Mantener <estado actual>»** para no volver a llenar el operador.
- **Cancelar** devuelve el equipo a su lugar (también con **Esc**).
- Filas completas clicables (*Opción de estado*). **↑↓** recorren, **Enter** elige. Patrón ARIA *menu*.
        `}}}},o={name:"Al soltar",args:{autoFocus:!1}},r={args:{ruta:"Calle 33 → Calle 14",reposicionar:{estado:"operativo",detalle:"Sigue con A. Noa · no hay que llenar datos"},cancelarLabel:"Cancelar · vuelve a Calle 33"}},s={name:"Opción de estado · estados",parameters:{controls:{disable:!0}},render:()=>a.jsx("div",{role:"menu","aria-label":"Ejemplo",style:{display:"flex",gap:24,flexWrap:"wrap"},children:[["Default",void 0],["Hover","hover"],["Focus","focus"]].map(([e,g])=>a.jsxs("div",{style:{width:288,display:"grid",gap:8},children:[a.jsx("span",{className:"t-mono-label",style:{color:"var(--color-text-secundary)"},children:e}),a.jsx(f,{estado:"operativo",accion:"Asignar",ayuda:"Queda operativo con un operador","data-state":g})]},e))})};var l,n,i;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Al soltar',
  args: {
    autoFocus: false
  }
}`,...(i=(n=o.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};var c,p,d;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    ruta: 'Calle 33 → Calle 14',
    reposicionar: {
      estado: 'operativo',
      detalle: 'Sigue con A. Noa · no hay que llenar datos'
    },
    cancelarLabel: 'Cancelar · vuelve a Calle 33'
  }
}`,...(d=(p=r.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var u,m,v;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Opción de estado · estados',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div role="menu" aria-label="Ejemplo" style={{
    display: 'flex',
    gap: 24,
    flexWrap: 'wrap'
  }}>
      {([['Default', undefined], ['Hover', 'hover'], ['Focus', 'focus']] as const).map(([n, s]) => <div key={n} style={{
      width: 288,
      display: 'grid',
      gap: 8
    }}>
          <span className="t-mono-label" style={{
        color: 'var(--color-text-secundary)'
      }}>{n}</span>
          <OpcionDeEstado estado="operativo" accion="Asignar" ayuda="Queda operativo con un operador" data-state={s} />
        </div>)}
    </div>
}`,...(v=(m=s.parameters)==null?void 0:m.docs)==null?void 0:v.source}}};const w=["AlSoltar","Reposicionar","OpcionEstados"];export{o as AlSoltar,s as OpcionEstados,r as Reposicionar,w as __namedExportsOrder,R as default};
