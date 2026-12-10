import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{r as R}from"./index-G8LIXM5I.js";import{fn as h}from"./dist-DH-M5T-F.js";import{N as I}from"./NuevaNota-oCT9MAse.js";import{T as M}from"./TarjetaDeNota-F4GLEmot.js";import{P as T,p as i,E as N}from"./PanelLateral-CGOMbt8z.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Textarea-DQx0M7-T.js";import"./Field-Cn0S9STa.js";import"./control.module-CrReD9Vi.js";import"./Toggle-BbcxQAjN.js";import"./Button-CvyGxF7-.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./lock-P0dqTVk8.js";import"./createLucideIcon-My0-esmL.js";import"./x-BL2uo48O.js";const k="_nueva_18vuf_2",H="_nuevaCabecera_18vuf_11",J="_seccionTitulo_18vuf_17",O="_notas_18vuf_22",z="_soloLectura_18vuf_29",l={nueva:k,nuevaCabecera:H,seccionTitulo:J,notas:O,soloLectura:z};function y({turno:e,notas:d,permiso:u="coordinador",onPublicar:r,onAlternarFijada:n,onCerrar:c,className:t}){const s=R.useId(),x=d.filter(o=>o.estado==="fijada"),v=d.filter(o=>o.estado!=="fijada");if(u==="solo-lectura")return a.jsx(T,{titulo:"Turno",subtitulo:e,onCerrar:c,className:t,children:a.jsxs("section",{className:l.soloLectura,children:[a.jsx("h3",{className:l.seccionTitulo,children:"Notas del turno"}),a.jsx("p",{className:i.ayuda,children:"Las notas del turno son solo para coordinadores y administradores."})]})});const g=o=>a.jsx("li",{children:a.jsx(M,{autor:o.autor,hora:o.hora,texto:o.texto,estado:o.estado,pie:o.estado==="fijada"?void 0:o.pie,onAlternarFijada:n?()=>n(o):void 0})},o.id);return a.jsxs(T,{titulo:"Turno",subtitulo:e,onCerrar:c,className:t,children:[a.jsxs("section",{className:l.nueva,"aria-labelledby":`${s}-nueva`,children:[a.jsxs("div",{className:l.nuevaCabecera,children:[a.jsx("h3",{id:`${s}-nueva`,className:l.seccionTitulo,children:"Nueva nota"}),a.jsx("p",{className:i.ayuda,children:"Para el próximo turno · solo la ven coordinadores"})]}),a.jsx(I,{onPublicar:r})]}),a.jsxs("section",{className:l.notas,"aria-labelledby":`${s}-notas`,children:[a.jsxs("h3",{id:`${s}-notas`,className:l.seccionTitulo,children:["Notas del turno · ",d.length]}),d.length===0&&a.jsx("p",{className:i.vacio,children:"Aún no hay notas para el próximo turno."}),x.length>0&&a.jsxs("div",{className:i.seccion,children:[a.jsxs(N,{id:`${s}-fijadas`,children:["Fijadas · ",x.length]}),a.jsx("ul",{className:i.lista,"aria-labelledby":`${s}-fijadas`,children:x.map(g)})]}),v.length>0&&a.jsxs("div",{className:i.seccion,children:[a.jsxs(N,{id:`${s}-recientes`,children:["Recientes · ",v.length]}),a.jsx("ul",{className:i.lista,"aria-labelledby":`${s}-recientes`,children:v.map(g)})]})]})]})}y.__docgenInfo={description:"Panel del ítem «Turno» del menú lateral: notas para el próximo turno (fijadas primero) y nueva nota.\nLa actividad del turno se sacó (13 nov): el registro del mapa vive en Historial.\nFigma: `Panel Turno` (1455:271).",methods:[],displayName:"PanelTurno",props:{turno:{required:!0,tsType:{name:"string"},description:"«Turno A · 08:00–20:00 · Coordinador M. Rojas»."},notas:{required:!0,tsType:{name:"Array",elements:[{name:"NotaTurno"}],raw:"NotaTurno[]"},description:""},permiso:{required:!1,tsType:{name:"union",raw:"'coordinador' | 'solo-lectura'",elements:[{name:"literal",value:"'coordinador'"},{name:"literal",value:"'solo-lectura'"}]},description:"Coordinador: escribe, fija y lee notas. Solo lectura: ve un mensaje (las notas son solo para coordinadores).",defaultValue:{value:"'coordinador'",computed:!1}},onPublicar:{required:!1,tsType:{name:"signature",type:"function",raw:"(nota: { texto: string; fijada: boolean }) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ texto: string; fijada: boolean }",signature:{properties:[{key:"texto",value:{name:"string",required:!0}},{key:"fijada",value:{name:"boolean",required:!0}}]}},name:"nota"}],return:{name:"void"}}},description:""},onAlternarFijada:{required:!1,tsType:{name:"signature",type:"function",raw:"(nota: NotaTurno) => void",signature:{arguments:[{type:{name:"NotaTurno"},name:"nota"}],return:{name:"void"}}},description:""},onCerrar:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const D=[{id:"n1",autor:"J. Soto",hora:"ayer 19:30",estado:"fijada",texto:"Calle 9 cerrada hasta nuevo aviso por inestabilidad del techo. No ingresar equipos."},{id:"n2",autor:"M. Rojas",hora:"06:40",estado:"reciente",pie:"Expira en 18 h",texto:"Pala L2 con falla hidráulica: mantención llega 08:00. No asignar Jumbo 02 a Calle 9."},{id:"n3",autor:"P. Díaz",hora:"ayer 13:10",estado:"por-expirar",pie:"Expira en 30 min",texto:"Revisar presión de neumáticos del Dumper 15 antes de salir."}],la={title:"Organismos/Panel Turno",component:y,tags:["autodocs"],args:{turno:"Turno A · 08:00–20:00 · Coordinador M. Rojas",notas:D,permiso:"coordinador",onPublicar:h(),onAlternarFijada:h(),onCerrar:h()},argTypes:{permiso:{control:"inline-radio",options:["coordinador","solo-lectura"]},notas:{control:!1}},decorators:[e=>a.jsx("div",{style:{height:900,display:"flex"},children:a.jsx(e,{})})],parameters:{layout:"fullscreen",docs:{description:{component:`
Panel del ítem «Turno» del menú lateral · Figma **Panel Turno** (1455:271).

- **Coordinador**: *Nueva nota* para el próximo turno (solo la ven coordinadores) y **Notas del turno**, con las **fijadas primero** y luego las recientes.
- El candado de cada nota alterna Reciente ↔ Fijada. Las fijadas no expiran; las recientes expiran a las 24 h y el pie pasa a rojo cuando queda menos de 1 h.
- **Solo lectura**: un mensaje indica que las notas son solo para coordinadores y administradores.
- La actividad del turno se sacó (13 nov): el registro de lo que pasa en el mapa vive en *Historial* y las alertas irán a notificaciones (por definir).

La historia *Interactiva* publica notas y alterna el candado.
        `}}}},p={},m={name:"Solo lectura",args:{permiso:"solo-lectura"}},j={name:"Sin notas",args:{notas:[]}},f={render:e=>{const[d,u]=R.useState(D);return a.jsx(y,{...e,notas:d,onPublicar:r=>{var n;(n=e.onPublicar)==null||n.call(e,r),u(c=>[{id:`n${Date.now()}`,autor:"Tú",hora:"ahora",texto:r.texto,estado:r.fijada?"fijada":"reciente",pie:"Expira en 24 h"},...c])},onAlternarFijada:r=>{var n;(n=e.onAlternarFijada)==null||n.call(e,r),u(c=>c.map(t=>t.id===r.id?{...t,estado:t.estado==="fijada"?"reciente":"fijada",pie:t.pie??"Expira en 24 h"}:t))}})}};var b,P,_;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:"{}",...(_=(P=p.parameters)==null?void 0:P.docs)==null?void 0:_.source}}};var S,L,q;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Solo lectura',
  args: {
    permiso: 'solo-lectura'
  }
}`,...(q=(L=m.parameters)==null?void 0:L.docs)==null?void 0:q.source}}};var C,E,$;j.parameters={...j.parameters,docs:{...(C=j.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Sin notas',
  args: {
    notas: []
  }
}`,...($=(E=j.parameters)==null?void 0:E.docs)==null?void 0:$.source}}};var A,F,w;f.parameters={...f.parameters,docs:{...(A=f.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(w=(F=f.parameters)==null?void 0:F.docs)==null?void 0:w.source}}};const da=["Coordinador","SoloLectura","SinNotas","Interactiva"];export{p as Coordinador,f as Interactiva,j as SinNotas,m as SoloLectura,da as __namedExportsOrder,la as default};
