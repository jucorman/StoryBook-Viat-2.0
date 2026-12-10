import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as $}from"./index-G8LIXM5I.js";import{I as v}from"./Icon-PX5xbyBP.js";import{C as T}from"./chevron-left-Ca7d0cqQ.js";import{C as q}from"./chevron-right-oOeKGYwk.js";import{S as I}from"./StateGrid-CmXFTgR4.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./createLucideIcon-My0-esmL.js";const z="_pagination_bhivn_2",H="_summary_bhivn_12",U="_pages_bhivn_21",k="_pageButton_bhivn_30",E="_ellipsis_bhivn_71",l={pagination:z,summary:H,pages:U,pageButton:k,ellipsis:E};function F(t,a,r){const s=r*2+5;if(a<=s)return Array.from({length:a},(i,n)=>n+1);const c=Math.max(t-r,2),d=Math.min(t+r,a-1),u=[1];c>2&&u.push("ellipsis-start");for(let i=c;i<=d;i++)u.push(i);return d<a-1&&u.push("ellipsis-end"),u.push(a),u}function b({page:t,total:a,pageSize:r=20,onPageChange:s,siblingCount:c=1,summary:d=(i,n,h)=>`Mostrando ${i}–${n} de ${h}`,className:u}){const i=Math.max(1,Math.ceil(a/r)),n=Math.min(Math.max(t,1),i),h=a===0?0:(n-1)*r+1,A=Math.min(n*r,a);return e.jsxs("nav",{"aria-label":"Paginación",className:[l.pagination,u].filter(Boolean).join(" "),children:[e.jsx("p",{className:l.summary,"aria-live":"polite",children:d(h,A,a)}),e.jsxs("ul",{className:l.pages,children:[e.jsx("li",{children:e.jsx("button",{type:"button",className:l.pageButton,disabled:n===1,"aria-label":"Página anterior",onClick:()=>s(n-1),children:e.jsx(v,{icon:T,size:20})})}),F(n,i,c).map(o=>typeof o=="number"?e.jsx("li",{children:e.jsx("button",{type:"button",className:l.pageButton,"aria-current":o===n?"page":void 0,"aria-label":`Página ${o}`,onClick:()=>o!==n&&s(o),children:o})},o):e.jsx("li",{className:l.ellipsis,"aria-hidden":"true",children:"…"},o)),e.jsx("li",{children:e.jsx("button",{type:"button",className:l.pageButton,disabled:n===i,"aria-label":"Página siguiente",onClick:()=>s(n+1),children:e.jsx(v,{icon:q,size:20})})})]})]})}function P({children:t,state:a,label:r}){return e.jsx("button",{type:"button",className:l.pageButton,"data-state":a,"aria-label":r,"aria-current":a==="active"?"page":void 0,disabled:a==="disabled",children:t})}b.__docgenInfo={description:"Resumen de registros + botones de página. Página activa en naranja.\nFigma: `Paginación` (2899:134) y `Botón de página` (2899:130).",methods:[],displayName:"Pagination",props:{page:{required:!0,tsType:{name:"number"},description:"Página actual (1-indexada)."},total:{required:!0,tsType:{name:"number"},description:"Total de registros."},pageSize:{required:!1,tsType:{name:"number"},description:"Registros por página.",defaultValue:{value:"20",computed:!1}},onPageChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(page: number) => void",signature:{arguments:[{type:{name:"number"},name:"page"}],return:{name:"void"}}},description:""},siblingCount:{required:!1,tsType:{name:"number"},description:"Páginas visibles a cada lado de la actual antes de mostrar «…».",defaultValue:{value:"1",computed:!1}},summary:{required:!1,tsType:{name:"signature",type:"function",raw:"(from: number, to: number, total: number) => string",signature:{arguments:[{type:{name:"number"},name:"from"},{type:{name:"number"},name:"to"},{type:{name:"number"},name:"total"}],return:{name:"string"}}},description:"Sustantivo del resumen. Por defecto «Mostrando 1–20 de 41».",defaultValue:{value:"(from, to, t) => `Mostrando ${from}–${to} de ${t}`",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};P.__docgenInfo={description:"Botón de página suelto, solo para documentar estados (Figma: Botón de página).",methods:[],displayName:"PageButtonPreview",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},state:{required:!0,tsType:{name:"union",raw:"'default' | 'hover' | 'active' | 'disabled'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'hover'"},{name:"literal",value:"'active'"},{name:"literal",value:"'disabled'"}]},description:""},label:{required:!0,tsType:{name:"string"},description:""}}};const Y={title:"Moléculas/Paginación",component:b,tags:["autodocs"],args:{page:1,total:41,pageSize:20,onPageChange:()=>{}},decorators:[t=>e.jsx("div",{style:{width:"min(720px, 90vw)"},children:e.jsx(t,{})})],parameters:{docs:{description:{component:'Resumen de registros + botones de página · Figma **Paginación** (2899:134) y **Botón de página** (2899:130).\n\nLa página activa va en naranja (`color/accent/orange`) con `aria-current="page"`. Anterior/Siguiente se deshabilitan en los extremos (opacidad 40%). Con muchas páginas se colapsan con «…» manteniendo la primera, la última y las vecinas de la actual.'}}},render:function(a){const[r,s]=$.useState(a.page);return e.jsx(b,{...a,page:r,onPageChange:s})}},p={},m={name:"Muchas páginas",args:{total:412,page:7}},g={name:"Una página",args:{total:8}},f={name:"Botón de página · estados",parameters:{controls:{disable:!0}},render:()=>e.jsx(I,{columns:["Default","Hover","Activo","Deshabilitado"],rows:["Número","Anterior","Siguiente"],render:(t,a)=>{const s={Default:"default",Hover:"hover",Activo:"active",Deshabilitado:"disabled"}[a];return t==="Número"?s==="disabled"?null:e.jsx(P,{state:s,label:"Página 1",children:"1"}):s==="active"?null:e.jsx(P,{state:s,label:t,children:e.jsx(v,{icon:t==="Anterior"?T:q,size:20})})}})};var y,x,j;p.parameters={...p.parameters,docs:{...(y=p.parameters)==null?void 0:y.docs,source:{originalSource:"{}",...(j=(x=p.parameters)==null?void 0:x.docs)==null?void 0:j.source}}};var B,_,N;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Muchas páginas',
  args: {
    total: 412,
    page: 7
  }
}`,...(N=(_=m.parameters)==null?void 0:_.docs)==null?void 0:N.source}}};var M,w,C;g.parameters={...g.parameters,docs:{...(M=g.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Una página',
  args: {
    total: 8
  }
}`,...(C=(w=g.parameters)==null?void 0:w.docs)==null?void 0:C.source}}};var S,D,R;f.parameters={...f.parameters,docs:{...(S=f.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Botón de página · estados',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <StateGrid columns={['Default', 'Hover', 'Activo', 'Deshabilitado']} rows={['Número', 'Anterior', 'Siguiente']} render={(tipo, estado) => {
    const states: Record<string, 'default' | 'hover' | 'active' | 'disabled'> = {
      Default: 'default',
      Hover: 'hover',
      Activo: 'active',
      Deshabilitado: 'disabled'
    };
    const state = states[estado];
    if (tipo === 'Número') {
      if (state === 'disabled') return null;
      return <PageButtonPreview state={state} label="Página 1">1</PageButtonPreview>;
    }
    if (state === 'active') return null;
    return <PageButtonPreview state={state} label={tipo}>
            <Icon icon={tipo === 'Anterior' ? ChevronLeft : ChevronRight} size={20} />
          </PageButtonPreview>;
  }} />
}`,...(R=(D=f.parameters)==null?void 0:D.docs)==null?void 0:R.source}}};const Z=["Default","MuchasPaginas","UnaPagina","BotonDePagina"];export{f as BotonDePagina,p as Default,m as MuchasPaginas,g as UnaPagina,Z as __namedExportsOrder,Y as default};
