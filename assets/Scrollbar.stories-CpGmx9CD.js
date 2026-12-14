import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{S as m}from"./Scrollbar-CrWGMiaX.js";import"./index-yBjzXJbu.js";const S={title:"Átomos/Scrollbar",component:m,tags:["autodocs"],parameters:{docs:{description:{component:"Barra de desplazamiento del DS sobre el scroll nativo. Figma: `Scrollbar` (1710:256054)."}}}},d={border:"1px solid var(--color-border-default)",borderRadius:8,padding:12,fontFamily:"var(--typography-family-body)",fontSize:14},a={args:{"aria-label":"Lista con scroll vertical",style:{...d,height:200,width:220},children:Array.from({length:20},(p,r)=>n.jsxs("p",{style:{margin:"0 0 8px"},children:["Dumper DP",String(r+1).padStart(3,"0")]},r))}},e={args:{direccion:"horizontal","aria-label":"Fila con scroll horizontal",style:{...d,width:300},children:n.jsx("div",{style:{display:"flex",gap:16,width:900},children:Array.from({length:12},(p,r)=>n.jsxs("span",{style:{whiteSpace:"nowrap"},children:["Calle ",r+1]},r))})}};var o,t,l;a.parameters={...a.parameters,docs:{...(o=a.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Lista con scroll vertical',
    style: {
      ...caja,
      height: 200,
      width: 220
    },
    children: Array.from({
      length: 20
    }, (_, i) => <p key={i} style={{
      margin: '0 0 8px'
    }}>Dumper DP{String(i + 1).padStart(3, '0')}</p>)
  }
}`,...(l=(t=a.parameters)==null?void 0:t.docs)==null?void 0:l.source}}};var i,s,c;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    direccion: 'horizontal',
    'aria-label': 'Fila con scroll horizontal',
    style: {
      ...caja,
      width: 300
    },
    children: <div style={{
      display: 'flex',
      gap: 16,
      width: 900
    }}>{Array.from({
        length: 12
      }, (_, i) => <span key={i} style={{
        whiteSpace: 'nowrap'
      }}>Calle {i + 1}</span>)}</div>
  }
}`,...(c=(s=e.parameters)==null?void 0:s.docs)==null?void 0:c.source}}};const f=["Vertical","Horizontal"];export{e as Horizontal,a as Vertical,f as __namedExportsOrder,S as default};
