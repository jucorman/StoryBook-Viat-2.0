import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import"./index-yBjzXJbu.js";const m="_tirador_a64ki_2",f={tirador:m};function s({estado:a="default",className:u,...p}){return e.jsx("span",{className:[f.tirador,u].filter(Boolean).join(" "),"data-estado":a,...p})}s.__docgenInfo={description:"Tirador de rango (riel de zanjas). Área de 24×24 con el centro como ancla; el círculo crece en\nHover (16) y Arrastrando (18 + halo). Focus muestra anillo de foco. Figma: `Tirador` (1395:31).",methods:[],displayName:"Tirador",props:{estado:{required:!1,tsType:{name:"union",raw:"'default' | 'hover' | 'focus' | 'arrastrando'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'hover'"},{name:"literal",value:"'focus'"},{name:"literal",value:"'arrastrando'"}]},description:"Fuerza un estado visual (para documentación). En uso real, hover/focus los da el navegador.",defaultValue:{value:"'default'",computed:!1}}},composes:["HTMLAttributes"]};const g={title:"Átomos/Tirador",component:s,tags:["autodocs"],args:{estado:"default"},argTypes:{estado:{control:"inline-radio",options:["default","hover","focus","arrastrando"]}},parameters:{docs:{description:{component:"Tirador de rango del Riel de zanjas. Figma: `Tirador` (1395:31)."}}}},r={},o={render:()=>e.jsx("div",{style:{display:"flex",gap:32},children:["default","hover","focus","arrastrando"].map(a=>e.jsxs("div",{style:{display:"grid",justifyItems:"center",gap:8},children:[e.jsx(s,{estado:a}),e.jsx("span",{style:{fontSize:12,color:"var(--color-text-secundary)",fontFamily:"var(--typography-family-body)"},children:a})]},a))})};var t,n,d;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:"{}",...(d=(n=r.parameters)==null?void 0:n.docs)==null?void 0:d.source}}};var l,i,c;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 32
  }}>
      {(['default', 'hover', 'focus', 'arrastrando'] as const).map(e => <div key={e} style={{
      display: 'grid',
      justifyItems: 'center',
      gap: 8
    }}>
          <Tirador estado={e} />
          <span style={{
        fontSize: 12,
        color: 'var(--color-text-secundary)',
        fontFamily: 'var(--typography-family-body)'
      }}>{e}</span>
        </div>)}
    </div>
}`,...(c=(i=o.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};const h=["Playground","Estados"];export{o as Estados,r as Playground,h as __namedExportsOrder,g as default};
