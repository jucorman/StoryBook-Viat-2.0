import{j as s}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as y}from"./dist-DH-M5T-F.js";import{I as b}from"./IconButton-BpVPYJ-a.js";import{S as D}from"./StateGrid-CmXFTgR4.js";import{E as j}from"./ellipsis-CgVfMxIQ.js";import{T as k}from"./trash-2-C9JaBY79.js";import{L,a as C}from"./lock-P0dqTVk8.js";import{M as E}from"./minus-Be8-jlgz.js";import{C as M}from"./calendar-CQ0JHAYR.js";import{X as S}from"./x-BL2uo48O.js";import{P as g}from"./plus-B4v5nAa-.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-PX5xbyBP.js";import"./createLucideIcon-My0-esmL.js";const t={Plus:g,Close:S,Calendar:M,Lock:C,Minus:E,"Lock open":L,Trash:k,Ellipsis:j},X={title:"Átomos/Icon Button",component:b,tags:["autodocs"],args:{icon:g,label:"Agregar",onClick:y()},argTypes:{icon:{options:Object.keys(t),mapping:t,control:{type:"select"}}},parameters:{docs:{description:{component:"Botón cuadrado de 36px con ícono Lucide de 20px (`color/text/secundary`). Hover pinta el fondo con `color/border/default`; foco con borde de 1.5px `color/focus/ring`. · Figma **Icon Button** (78:17).\n\n`label` es obligatorio: se usa como `aria-label` y tooltip nativo, ya que el botón no tiene texto visible."}}}},o={},e={args:{disabled:!0}},r={name:"Matriz de estados",parameters:{layout:"padded",controls:{disable:!0}},render:()=>s.jsx(D,{columns:Object.keys(t),rows:["Default","Hover","Focus"],render:(x,a)=>s.jsx(b,{icon:t[a],label:a,"data-state":x.toLowerCase()})})};var n,c,i;o.parameters={...o.parameters,docs:{...(n=o.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(i=(c=o.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var d,m,p;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(p=(m=e.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var l,u,f;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Matriz de estados',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    }
  },
  render: () => <StateGrid columns={Object.keys(icons)} rows={['Default', 'Hover', 'Focus']} render={(state, icon) => <IconButton icon={icons[icon]} label={icon} data-state={state.toLowerCase()} />} />
}`,...(f=(u=r.parameters)==null?void 0:u.docs)==null?void 0:f.source}}};const J=["Default","Disabled","MatrizDeEstados"];export{o as Default,e as Disabled,r as MatrizDeEstados,J as __namedExportsOrder,X as default};
