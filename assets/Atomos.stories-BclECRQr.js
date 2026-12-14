import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{B as j}from"./Badge-DhpCczyl.js";import{s as i}from"./Mapa.module-zpQ9IhOe.js";import"./index-yBjzXJbu.js";const x=(...a)=>a.filter(Boolean).join(" ");function b({estado:a="default",className:r,...o}){return e.jsx("span",{className:x(i.tirador,r),"data-estado":a,...o})}function n({nombre:a,operativa:r,estado:o}){return e.jsxs("span",{className:i.linea,children:[e.jsx("span",{className:i.lineaBarra,"data-operativa":r,"aria-hidden":!0}),e.jsx("span",{className:i.lineaNombre,children:a}),e.jsx(j,{status:r?"operativo":"fuera-de-servicio",children:o})]})}function d({direccion:a="vertical",className:r,children:o,...S}){return e.jsx("div",{className:x(i.scroll,r),"data-direccion":a,tabIndex:0,...S,children:o})}b.__docgenInfo={description:"Tirador de rango (riel de zanjas). Área de 24×24 con el centro como ancla; el círculo crece en\nHover (16) y Arrastrando (18 + halo). Focus muestra anillo de foco.\nFigma: `Tirador` (1395:31). El Riel de zanjas usa esta misma apariencia.",methods:[],displayName:"Tirador",props:{estado:{required:!1,tsType:{name:"union",raw:"'default' | 'hover' | 'focus' | 'arrastrando'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'hover'"},{name:"literal",value:"'focus'"},{name:"literal",value:"'arrastrando'"}]},description:"Fuerza un estado visual (para documentación). En uso real, hover/focus los da el navegador.",defaultValue:{value:"'default'",computed:!1}}},composes:["HTMLAttributes"]};n.__docgenInfo={description:"Línea de transporte con barra de color y chip de estado. Figma: `Line Status Indicator` (235:11).",methods:[],displayName:"IndicadorDeLinea",props:{nombre:{required:!0,tsType:{name:"string"},description:""},operativa:{required:!0,tsType:{name:"boolean"},description:"Verde = operativa; Rojo = fuera de servicio."},estado:{required:!1,tsType:{name:"string"},description:"Texto del chip; por defecto «Operativo» / «Fuera de servicio»."}}};d.__docgenInfo={description:"Contenedor con la barra de desplazamiento del DS: 6px, pulgar `neutral` redondeado, sin flechas.\nUsa el scroll nativo (accesible con teclado y lector de pantalla) y solo cambia su apariencia.\nFigma: `Scrollbar / Vertical` y `Scrollbar / Horizontal` (1710:256054).",methods:[],displayName:"AreaDeScroll",props:{direccion:{required:!1,tsType:{name:"union",raw:"'vertical' | 'horizontal' | 'ambas'",elements:[{name:"literal",value:"'vertical'"},{name:"literal",value:"'horizontal'"},{name:"literal",value:"'ambas'"}]},description:"Dirección del desplazamiento.",defaultValue:{value:"'vertical'",computed:!1}},children:{required:!0,tsType:{name:"ReactNode"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""}},composes:["HTMLAttributes"]};const A={title:"Átomos/Mapa",parameters:{docs:{description:{component:"Átomos de apoyo del mapa: Tirador (1395:31), Line Status Indicator (235:11) y Scrollbar (1710:256054)."}}}},T={fontSize:12,color:"var(--color-text-secundary)",fontFamily:"var(--typography-family-body)"},s={name:"Tirador",render:()=>e.jsx("div",{style:{display:"flex",gap:32},children:["default","hover","focus","arrastrando"].map(a=>e.jsxs("div",{style:{display:"grid",justifyItems:"center",gap:8},children:[e.jsx(b,{estado:a}),e.jsx("span",{style:T,children:a})]},a))})},t={name:"Line Status Indicator",render:()=>e.jsxs("div",{style:{display:"grid",gap:12},children:[e.jsx(n,{nombre:"Línea 1",operativa:!0}),e.jsx(n,{nombre:"Línea 1",operativa:!1})]})},l={render:()=>e.jsxs("div",{style:{display:"flex",gap:32},children:[e.jsx(d,{"aria-label":"Lista con scroll vertical",style:{height:200,width:220,border:"1px solid var(--color-border-default)",borderRadius:8,padding:12},children:Array.from({length:20},(a,r)=>e.jsxs("p",{style:{margin:"0 0 8px",fontSize:14},children:["Dumper DP",String(r+1).padStart(3,"0")]},r))}),e.jsx(d,{direccion:"horizontal","aria-label":"Fila con scroll horizontal",style:{width:300,border:"1px solid var(--color-border-default)",borderRadius:8,padding:12},children:e.jsx("div",{style:{display:"flex",gap:8,width:900},children:Array.from({length:12},(a,r)=>e.jsxs("span",{style:{fontSize:14,whiteSpace:"nowrap"},children:["Calle ",r+1]},r))})})]})};var c,p,u;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Tirador',
  render: () => <div style={{
    display: 'flex',
    gap: 32
  }}>
      {(['default', 'hover', 'focus', 'arrastrando'] as const).map(e => <div key={e} style={{
      display: 'grid',
      justifyItems: 'center',
      gap: 8
    }}><Tirador estado={e} /><span style={rotulo}>{e}</span></div>)}
    </div>
}`,...(u=(p=s.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var m,y,f;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Line Status Indicator',
  render: () => <div style={{
    display: 'grid',
    gap: 12
  }}>
      <IndicadorDeLinea nombre="Línea 1" operativa />
      <IndicadorDeLinea nombre="Línea 1" operativa={false} />
    </div>
}`,...(f=(y=t.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var v,h,g;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 32
  }}>
      <AreaDeScroll aria-label="Lista con scroll vertical" style={{
      height: 200,
      width: 220,
      border: '1px solid var(--color-border-default)',
      borderRadius: 8,
      padding: 12
    }}>
        {Array.from({
        length: 20
      }, (_, i) => <p key={i} style={{
        margin: '0 0 8px',
        fontSize: 14
      }}>Dumper DP{String(i + 1).padStart(3, '0')}</p>)}
      </AreaDeScroll>
      <AreaDeScroll direccion="horizontal" aria-label="Fila con scroll horizontal" style={{
      width: 300,
      border: '1px solid var(--color-border-default)',
      borderRadius: 8,
      padding: 12
    }}>
        <div style={{
        display: 'flex',
        gap: 8,
        width: 900
      }}>{Array.from({
          length: 12
        }, (_, i) => <span key={i} style={{
          fontSize: 14,
          whiteSpace: 'nowrap'
        }}>Calle {i + 1}</span>)}</div>
      </AreaDeScroll>
    </div>
}`,...(g=(h=l.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};const w=["Tiradores","LineStatus","Scrollbar"];export{t as LineStatus,l as Scrollbar,s as Tiradores,w as __namedExportsOrder,A as default};
