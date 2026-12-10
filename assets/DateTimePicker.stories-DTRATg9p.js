import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as m}from"./index-G8LIXM5I.js";import{fn as M}from"./dist-DH-M5T-F.js";import{D as r}from"./DateTimePicker-lc-d3ae9.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Field-Cn0S9STa.js";import"./control.module-CrReD9Vi.js";import"./calendar-CQ0JHAYR.js";import"./createLucideIcon-My0-esmL.js";const L={title:"Moléculas/Date Time Picker",component:r,tags:["autodocs"],args:{label:"Inicio de mantención",onChange:M()},argTypes:{label:{control:"text"},helper:{control:"text"},error:{control:"text"}},decorators:[a=>e.jsx("div",{style:{width:280},children:e.jsx(a,{})})],parameters:{docs:{description:{component:`
Selector de fecha y hora · Figma **Date Time Picker** (102:17) y **Date Field** (659:1691).

Se usa en la línea de tiempo (histórico de movimientos) y en las horas de inicio/fin de mantención.

- Muestra el valor con el formato de Figma: **21/10/2026 · 06:00**.
- Al hacer clic, o con **Enter/Espacio**, abre el selector nativo del navegador. Con el teclado también se pueden escribir los segmentos directamente.
- El valor usa el formato de \`<input type="datetime-local">\` (\`YYYY-MM-DDTHH:mm\`). Usa \`min\`/\`max\` para limitar el rango.
- **Error**: se conserva el valor; borde, ícono y mensaje en danger, y el mensaje repite el valor en negrita.
        `}}}},i={},s={args:{defaultValue:"2024-12-20T01:00"}},t={args:{label:"Término",defaultValue:"2026-10-21T05:00",error:e.jsxs(e.Fragment,{children:["El término ",e.jsx("b",{children:"05:00"})," debe ser posterior al inicio (06:00)."]})}},l={args:{disabled:!0,helper:"Disponible cuando elijas un equipo."}},n={name:"Read-only",args:{readOnly:!0,defaultValue:"2026-10-21T06:00"}},c={name:"Inicio y término (validación)",parameters:{controls:{disable:!0}},render:()=>{const[a,R]=m.useState("2026-10-21T06:00"),[o,Y]=m.useState("2026-10-21T05:00"),H=o!==""&&o<=a;return e.jsxs("div",{style:{display:"grid",gap:16},children:[e.jsx(r,{label:"Inicio",value:a,onChange:R}),e.jsx(r,{label:"Término",value:o,min:a,onChange:Y,error:H?e.jsxs(e.Fragment,{children:["El término ",e.jsx("b",{children:o.slice(11)})," debe ser posterior al inicio (",a.slice(11),")."]}):void 0})]})}},d={parameters:{layout:"padded",controls:{disable:!0}},decorators:[a=>e.jsx(a,{})],render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, 280px)",gap:24},children:[e.jsx(r,{label:"Default"}),e.jsx(r,{label:"Filled",defaultValue:"2024-12-20T01:00"}),e.jsx(r,{label:"Hover","data-state":"hover"}),e.jsx(r,{label:"Focus","data-state":"focus"}),e.jsx(r,{label:"Error",defaultValue:"2026-10-21T05:00",error:e.jsxs(e.Fragment,{children:["El término ",e.jsx("b",{children:"05:00"})," debe ser posterior al inicio (06:00)."]})}),e.jsx(r,{label:"Disabled",disabled:!0}),e.jsx(r,{label:"Read-only",defaultValue:"2026-10-21T06:00",readOnly:!0})]})};var u,p,b;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(p=i.parameters)==null?void 0:p.docs)==null?void 0:b.source}}};var g,f,T;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    defaultValue: '2024-12-20T01:00'
  }
}`,...(T=(f=s.parameters)==null?void 0:f.docs)==null?void 0:T.source}}};var y,x,v;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    label: 'Término',
    defaultValue: '2026-10-21T05:00',
    error: <>El término <b>05:00</b> debe ser posterior al inicio (06:00).</>
  }
}`,...(v=(x=t.parameters)==null?void 0:x.docs)==null?void 0:v.source}}};var j,D,h;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    disabled: true,
    helper: 'Disponible cuando elijas un equipo.'
  }
}`,...(h=(D=l.parameters)==null?void 0:D.docs)==null?void 0:h.source}}};var E,F,S;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Read-only',
  args: {
    readOnly: true,
    defaultValue: '2026-10-21T06:00'
  }
}`,...(S=(F=n.parameters)==null?void 0:F.docs)==null?void 0:S.source}}};var k,P,V;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Inicio y término (validación)',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [inicio, setInicio] = useState('2026-10-21T06:00');
    const [fin, setFin] = useState('2026-10-21T05:00');
    const invalido = fin !== '' && fin <= inicio;
    return <div style={{
      display: 'grid',
      gap: 16
    }}>
        <DateTimePicker label="Inicio" value={inicio} onChange={setInicio} />
        <DateTimePicker label="Término" value={fin} min={inicio} onChange={setFin} error={invalido ? <>El término <b>{fin.slice(11)}</b> debe ser posterior al inicio ({inicio.slice(11)}).</> : undefined} />
      </div>;
  }
}`,...(V=(P=c.parameters)==null?void 0:P.docs)==null?void 0:V.source}}};var I,C,O;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, 280px)',
    gap: 24
  }}>
      <DateTimePicker label="Default" />
      <DateTimePicker label="Filled" defaultValue="2024-12-20T01:00" />
      <DateTimePicker label="Hover" data-state="hover" />
      <DateTimePicker label="Focus" data-state="focus" />
      <DateTimePicker label="Error" defaultValue="2026-10-21T05:00" error={<>El término <b>05:00</b> debe ser posterior al inicio (06:00).</>} />
      <DateTimePicker label="Disabled" disabled />
      <DateTimePicker label="Read-only" defaultValue="2026-10-21T06:00" readOnly />
    </div>
}`,...(O=(C=d.parameters)==null?void 0:C.docs)==null?void 0:O.source}}};const N=["Default","Filled","Error","Disabled","ReadOnly","InicioYTermino","Estados"];export{i as Default,l as Disabled,t as Error,d as Estados,s as Filled,c as InicioYTermino,n as ReadOnly,N as __namedExportsOrder,L as default};
