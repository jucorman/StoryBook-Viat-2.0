import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as q}from"./dist-DH-M5T-F.js";import{r as x}from"./index-G8LIXM5I.js";import{S as B}from"./StateGrid-CmXFTgR4.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";const R="_root_1owo0_2",T="_field_1owo0_7",A="_disabled_1owo0_16",H="_input_1owo0_17",V="_label_1owo0_21",J="_boxWrap_1owo0_36",K="_box_1owo0_36",P="_check_1owo0_71",Q="_invalid_1owo0_98",e={root:R,field:T,disabled:A,input:H,label:V,boxWrap:J,box:K,check:P,invalid:Q},p=x.forwardRef(function({label:o,invalid:i=!1,className:m,id:U,disabled:b,...G},I){const O=x.useId(),u=U??O,h=a.jsxs("span",{className:e.boxWrap,children:[a.jsx("input",{ref:I,id:u,type:"checkbox",className:e.input,disabled:b,"aria-invalid":i||void 0,...G}),a.jsx("span",{className:e.box,"aria-hidden":"true",children:a.jsx("svg",{className:e.check,width:"14",height:"11",viewBox:"0 0 14 11",fill:"none",children:a.jsx("path",{d:"M1.5 5.5L5 9L12.5 1.5",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]});return o?a.jsxs("label",{htmlFor:u,className:[e.root,e.field,i&&e.invalid,b&&e.disabled,m].filter(Boolean).join(" "),children:[h,a.jsx("span",{className:e.label,children:o})]}):a.jsx("span",{className:[e.root,i&&e.invalid,m].filter(Boolean).join(" "),children:h})});p.__docgenInfo={description:"Checkbox de 20px. Con `label`, toda la fila es el área de clic\n(alto mínimo 32px, WCAG 2.5.8 ≥ 24px) y el hover pinta la fila completa.\nFigma: `Checkbox` (101:8) y `Checkbox Field` (673:34).",methods:[],displayName:"Checkbox",props:{label:{required:!1,tsType:{name:"ReactNode"},description:"Texto de la fila (Figma: Checkbox Field). Sin label se renderiza solo la caja\n(Figma: Checkbox) y debes pasar `aria-label`."},invalid:{required:!1,tsType:{name:"boolean"},description:"Estado de error de validación (borde rojo).",defaultValue:{value:"false",computed:!1}}},composes:["Omit"]};const oe={title:"Átomos/Checkbox",component:p,tags:["autodocs"],args:{label:"Línea 1",onChange:q()},parameters:{docs:{description:{component:'Checkbox de 20px · Figma **Checkbox** (101:8) y **Checkbox Field** (673:34).\n\nCon `label`, toda la fila es el área de clic (alto mínimo 32px, WCAG 2.5.8 ≥ 24px) y el hover pinta la fila completa para mostrar el área interactiva. Usa un `<input type="checkbox">` nativo, así que funciona con teclado y lectores de pantalla.'}}}},r={},s={args:{defaultChecked:!0}},n={args:{disabled:!0}},t={args:{invalid:!0}},c={name:"Solo caja (sin label)",args:{label:void 0,"aria-label":"Seleccionar fila"}},l={name:"Matriz de estados",parameters:{layout:"padded",controls:{disable:!0}},render:()=>a.jsx(B,{columns:["Unchecked","Checked","Disabled","Hover","Focus","Error"],rows:["Checkbox","Checkbox Field"],render:(d,o)=>a.jsx(p,{label:d==="Checkbox Field"?"Línea 1":void 0,"aria-label":d==="Checkbox"?o:void 0,checked:o==="Checked",readOnly:!0,disabled:o==="Disabled",invalid:o==="Error","data-state":o.toLowerCase()})})};var k,C,f;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:"{}",...(f=(C=r.parameters)==null?void 0:C.docs)==null?void 0:f.source}}};var _,g,v;s.parameters={...s.parameters,docs:{...(_=s.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    defaultChecked: true
  }
}`,...(v=(g=s.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var j,w,y;n.parameters={...n.parameters,docs:{...(j=n.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(y=(w=n.parameters)==null?void 0:w.docs)==null?void 0:y.source}}};var S,F,E;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    invalid: true
  }
}`,...(E=(F=t.parameters)==null?void 0:F.docs)==null?void 0:E.source}}};var L,D,N;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Solo caja (sin label)',
  args: {
    label: undefined,
    'aria-label': 'Seleccionar fila'
  }
}`,...(N=(D=c.parameters)==null?void 0:D.docs)==null?void 0:N.source}}};var W,z,M;l.parameters={...l.parameters,docs:{...(W=l.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Matriz de estados',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    }
  },
  render: () => <StateGrid columns={['Unchecked', 'Checked', 'Disabled', 'Hover', 'Focus', 'Error']} rows={['Checkbox', 'Checkbox Field']} render={(row, state) => <Checkbox label={row === 'Checkbox Field' ? 'Línea 1' : undefined} aria-label={row === 'Checkbox' ? state : undefined} checked={state === 'Checked'} readOnly disabled={state === 'Disabled'} invalid={state === 'Error'} data-state={state.toLowerCase()} />} />
}`,...(M=(z=l.parameters)==null?void 0:z.docs)==null?void 0:M.source}}};const re=["Unchecked","Checked","Disabled","Error","SoloCaja","MatrizDeEstados"];export{s as Checked,n as Disabled,t as Error,l as MatrizDeEstados,c as SoloCaja,r as Unchecked,re as __namedExportsOrder,oe as default};
