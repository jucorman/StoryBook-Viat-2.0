import{j as u}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as Y}from"./dist-DH-M5T-F.js";import{B as X}from"./Button-CvyGxF7-.js";import{I as Z}from"./Icon-PX5xbyBP.js";import{S as $}from"./StateGrid-CmXFTgR4.js";import{P as ee}from"./plus-B4v5nAa-.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./createLucideIcon-My0-esmL.js";const ue={title:"Átomos/Button",component:X,tags:["autodocs"],args:{children:"Texto Botón",variant:"primary",size:"md",onClick:Y()},argTypes:{variant:{control:"inline-radio",options:["primary","secondary","tertiary","link","danger"]},size:{control:"inline-radio",options:["md","sm"]},iconLeft:{control:!1}},parameters:{docs:{description:{component:`
Botón de acción de VIAT · Figma **Button** (13:14) y **Button_sm** (894:14658).

**Cuándo usar cada tipo**
- **Primary** — acción confirmatoria. Máximo uno por vista.
- **Secondary** — acción alternativa junto a una Primary.
- **Tertiary** (ghost) — navegación por defecto en la topbar; \`selected\` = abierto/seleccionado.
- **Link** — acción en línea de bajo énfasis.
- **Danger** — solo acciones destructivas o irreversibles (eliminar mantención, anular evento). Solo como botón principal de un *Modal Tipo=Destructivo* y siempre acompañado de un *Cancelar* (Tertiary). No para acciones reversibles (usar Primary + toast con «Deshacer»).

**Copy**: verbo concreto que repita la acción del título («Eliminar», «Anular evento»). Nunca «Sí» u «OK».

**Accesibilidad**: contraste de texto ≥ 5.9:1 en todos los tipos (WCAG AA). El foco es un anillo de 2px \`color/focus/ring\`. \`loading\` expone \`aria-busy\`.
        `}}}},r={},n={args:{variant:"secondary"}},o={args:{variant:"tertiary"}},t={name:"Tertiary · Selected",args:{variant:"tertiary",selected:!0}},s={name:"Link",args:{variant:"link"}},i={args:{variant:"danger",children:"Eliminar mantención"}},c={args:{loading:!0}},d={args:{disabled:!0}},m={name:"Tamaño sm",args:{size:"sm"}},l={name:"Con ícono",args:{variant:"secondary",iconLeft:u.jsx(Z,{icon:ee,size:16}),children:"Agregar equipo"}},ae=["primary","secondary","tertiary","link","danger"],re=["Default","Hover","Pressed","Focus","Loading","Disabled","Selected"],a={name:"Matriz de estados",parameters:{layout:"padded",controls:{disable:!0}},render:g=>u.jsx($,{columns:re,rows:ae,render:(p,e)=>e==="Selected"&&p!=="tertiary"||e==="Loading"&&p==="link"?null:u.jsx(X,{...g,variant:p,size:g.size,loading:e==="Loading",disabled:e==="Disabled",selected:e==="Selected","data-state":e.toLowerCase(),children:"Texto Botón"})})};var y,v,S;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:"{}",...(S=(v=r.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var f,b,L;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    variant: 'secondary'
  }
}`,...(L=(b=n.parameters)==null?void 0:b.docs)==null?void 0:L.source}}};var T,z,x;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    variant: 'tertiary'
  }
}`,...(x=(z=o.parameters)==null?void 0:z.docs)==null?void 0:x.source}}};var D,k,B;t.parameters={...t.parameters,docs:{...(D=t.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Tertiary · Selected',
  args: {
    variant: 'tertiary',
    selected: true
  }
}`,...(B=(k=t.parameters)==null?void 0:k.docs)==null?void 0:B.source}}};var h,C,P;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Link',
  args: {
    variant: 'link'
  }
}`,...(P=(C=s.parameters)==null?void 0:C.docs)==null?void 0:P.source}}};var A,E,j;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    variant: 'danger',
    children: 'Eliminar mantención'
  }
}`,...(j=(E=i.parameters)==null?void 0:E.docs)==null?void 0:j.source}}};var M,I,w;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...(w=(I=c.parameters)==null?void 0:I.docs)==null?void 0:w.source}}};var V,q,F;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(F=(q=d.parameters)==null?void 0:q.docs)==null?void 0:F.source}}};var G,W,_;m.parameters={...m.parameters,docs:{...(G=m.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Tamaño sm',
  args: {
    size: 'sm'
  }
}`,...(_=(W=m.parameters)==null?void 0:W.docs)==null?void 0:_.source}}};var N,O,H;l.parameters={...l.parameters,docs:{...(N=l.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'Con ícono',
  args: {
    variant: 'secondary',
    iconLeft: <Icon icon={Plus} size={16} />,
    children: 'Agregar equipo'
  }
}`,...(H=(O=l.parameters)==null?void 0:O.docs)==null?void 0:H.source}}};var K,R,J,Q,U;a.parameters={...a.parameters,docs:{...(K=a.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'Matriz de estados',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    }
  },
  render: args => <StateGrid columns={states} rows={variants} render={(variant, state) => {
    if (state === 'Selected' && variant !== 'tertiary') return null;
    if (state === 'Loading' && variant === 'link') return null;
    return <Button {...args} variant={variant as ButtonVariant} size={args.size} loading={state === 'Loading'} disabled={state === 'Disabled'} selected={state === 'Selected'} data-state={state.toLowerCase()}>
            Texto Botón
          </Button>;
  }} />
}`,...(J=(R=a.parameters)==null?void 0:R.docs)==null?void 0:J.source},description:{story:"Matriz completa Type × State, igual a la del archivo de Figma. Cambia el tema en la barra para ver el modo Dark.",...(U=(Q=a.parameters)==null?void 0:Q.docs)==null?void 0:U.description}}};const ge=["Primary","Secondary","Tertiary","TertiarySelected","LinkVariant","Danger","Loading","Disabled","Small","WithIcon","MatrizDeEstados"];export{i as Danger,d as Disabled,s as LinkVariant,c as Loading,a as MatrizDeEstados,r as Primary,n as Secondary,m as Small,o as Tertiary,t as TertiarySelected,l as WithIcon,ge as __namedExportsOrder,ue as default};
