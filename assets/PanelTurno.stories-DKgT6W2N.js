import{j as c}from"./jsx-runtime-Cf8x2fCZ.js";import{r as C}from"./index-G8LIXM5I.js";import{fn as l}from"./dist-DH-M5T-F.js";import{P as L}from"./PanelTurno-sXcheaP_.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./NuevaNota-oCT9MAse.js";import"./Textarea-DQx0M7-T.js";import"./Field-Cn0S9STa.js";import"./control.module-CrReD9Vi.js";import"./Toggle-BbcxQAjN.js";import"./Button-CvyGxF7-.js";import"./TarjetaDeNota-F4GLEmot.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./lock-P0dqTVk8.js";import"./createLucideIcon-My0-esmL.js";import"./PanelLateral-CGOMbt8z.js";import"./x-BL2uo48O.js";const T=[{id:"n1",autor:"J. Soto",hora:"ayer 19:30",estado:"fijada",texto:"Calle 9 cerrada hasta nuevo aviso por inestabilidad del techo. No ingresar equipos."},{id:"n2",autor:"M. Rojas",hora:"06:40",estado:"reciente",pie:"Expira en 18 h",texto:"Pala L2 con falla hidráulica: mantención llega 08:00. No asignar Jumbo 02 a Calle 9."},{id:"n3",autor:"P. Díaz",hora:"ayer 13:10",estado:"por-expirar",pie:"Expira en 30 min",texto:"Revisar presión de neumáticos del Dumper 15 antes de salir."}],Q={title:"Organismos/Panel Turno",component:L,tags:["autodocs"],args:{turno:"Turno A · 08:00–20:00 · Coordinador M. Rojas",notas:T,permiso:"coordinador",onPublicar:l(),onAlternarFijada:l(),onCerrar:l()},argTypes:{permiso:{control:"inline-radio",options:["coordinador","solo-lectura"]},notas:{control:!1}},decorators:[a=>c.jsx("div",{style:{height:900,display:"flex"},children:c.jsx(a,{})})],parameters:{layout:"fullscreen",docs:{description:{component:`
Panel del ítem «Turno» del menú lateral · Figma **Panel Turno** (1455:271).

- **Coordinador**: *Nueva nota* para el próximo turno (solo la ven coordinadores) y **Notas del turno**, con las **fijadas primero** y luego las recientes.
- El candado de cada nota alterna Reciente ↔ Fijada. Las fijadas no expiran; las recientes expiran a las 24 h y el pie pasa a rojo cuando queda menos de 1 h.
- **Solo lectura**: un mensaje indica que las notas son solo para coordinadores y administradores.
- La actividad del turno se sacó (13 nov): el registro de lo que pasa en el mapa vive en *Historial* y las alertas irán a notificaciones (por definir).

La historia *Interactiva* publica notas y alterna el candado.
        `}}}},n={},t={name:"Solo lectura",args:{permiso:"solo-lectura"}},i={name:"Sin notas",args:{notas:[]}},s={render:a=>{const[b,p]=C.useState(T);return c.jsx(L,{...a,notas:b,onPublicar:o=>{var e;(e=a.onPublicar)==null||e.call(a,o),p(d=>[{id:`n${Date.now()}`,autor:"Tú",hora:"ahora",texto:o.texto,estado:o.fijada?"fijada":"reciente",pie:"Expira en 24 h"},...d])},onAlternarFijada:o=>{var e;(e=a.onAlternarFijada)==null||e.call(a,o),p(d=>d.map(r=>r.id===o.id?{...r,estado:r.estado==="fijada"?"reciente":"fijada",pie:r.pie??"Expira en 24 h"}:r))}})}};var m,u,x;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(x=(u=n.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};var j,f,h;t.parameters={...t.parameters,docs:{...(j=t.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Solo lectura',
  args: {
    permiso: 'solo-lectura'
  }
}`,...(h=(f=t.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var S,g,v;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Sin notas',
  args: {
    notas: []
  }
}`,...(v=(g=i.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var P,y,E;s.parameters={...s.parameters,docs:{...(P=s.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: args => {
    const [lista, setLista] = useState(notas);
    return <PanelTurno {...args} notas={lista} onPublicar={n => {
      args.onPublicar?.(n);
      setLista(l => [{
        id: \`n\${Date.now()}\`,
        autor: 'Tú',
        hora: 'ahora',
        texto: n.texto,
        estado: n.fijada ? 'fijada' : 'reciente',
        pie: 'Expira en 24 h'
      }, ...l]);
    }} onAlternarFijada={nota => {
      args.onAlternarFijada?.(nota);
      setLista(l => l.map(x => x.id === nota.id ? {
        ...x,
        estado: x.estado === 'fijada' ? 'reciente' : 'fijada',
        pie: x.pie ?? 'Expira en 24 h'
      } : x));
    }} />;
  }
}`,...(E=(y=s.parameters)==null?void 0:y.docs)==null?void 0:E.source}}};const U=["Coordinador","SoloLectura","SinNotas","Interactiva"];export{n as Coordinador,s as Interactiva,i as SinNotas,t as SoloLectura,U as __namedExportsOrder,Q as default};
