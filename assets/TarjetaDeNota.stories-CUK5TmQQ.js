import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{r as h}from"./index-G8LIXM5I.js";import{fn as S}from"./dist-DH-M5T-F.js";import{T as E}from"./TarjetaDeNota-F4GLEmot.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./lock-P0dqTVk8.js";import"./createLucideIcon-My0-esmL.js";const P="Pala L2 con falla hidráulica: mantención llega 08:00. No asignar Jumbo 02 a Calle 9.",v={title:"Moléculas/Tarjeta de nota",component:E,tags:["autodocs"],args:{autor:"M. Rojas",hora:"06:40",texto:P,estado:"reciente",pie:"Expira en 18 h",onAlternarFijada:S()},decorators:[t=>n.jsx("div",{style:{width:288},children:n.jsx(t,{})})],parameters:{docs:{description:{component:`
Nota general del turno (solo coordinadores) · Figma **Tarjeta de nota** (1447:60).

- **Reciente**: expira a las 24 h.
- **Fijada**: con candado, no expira (fondo \`color/input/bg-warning\`).
- **Por expirar**: queda menos de 1 h; el pie pasa a \`color/text/danger\`.
- El candado alterna Reciente ↔ Fijada. Sin \`onAlternarFijada\` no se muestra (lectura).
        `}}}},a={},e={args:{estado:"fijada"}},r={name:"Por expirar",args:{estado:"por-expirar",pie:"Expira en 30 min"}},o={name:"Alternar candado",parameters:{controls:{disable:!0}},render:t=>{const[s,A]=h.useState(!1);return n.jsx(E,{...t,estado:s?"fijada":"reciente",onAlternarFijada:()=>A(!s)})}};var i,d,c;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(c=(d=a.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var p,m,l;e.parameters={...e.parameters,docs:{...(p=e.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    estado: 'fijada'
  }
}`,...(l=(m=e.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var u,j,x;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Por expirar',
  args: {
    estado: 'por-expirar',
    pie: 'Expira en 30 min'
  }
}`,...(x=(j=r.parameters)==null?void 0:j.docs)==null?void 0:x.source}}};var f,g,F;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Alternar candado',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => {
    const [fijada, setFijada] = useState(false);
    return <TarjetaDeNota {...args} estado={fijada ? 'fijada' : 'reciente'} onAlternarFijada={() => setFijada(!fijada)} />;
  }
}`,...(F=(g=o.parameters)==null?void 0:g.docs)==null?void 0:F.source}}};const y=["Reciente","Fijada","PorExpirar","AlternarCandado"];export{o as AlternarCandado,e as Fijada,r as PorExpirar,a as Reciente,y as __namedExportsOrder,v as default};
