import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{r as j}from"./index-G8LIXM5I.js";import{fn as o}from"./dist-DH-M5T-F.js";import{P as c}from"./PanelEventos-Cw3TDcy_.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./FilaDeEvento-RgDH3CJN.js";import"./EncabezadoDeEvento-C7ttrK_E.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./createLucideIcon-My0-esmL.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";import"./chevron-right-oOeKGYwk.js";import"./grip-vertical-B_Cipi8k.js";import"./TarjetaDeEvento-CCrUvSnz.js";import"./Toggle-BbcxQAjN.js";import"./PanelLateral-CGOMbt8z.js";const T=[{id:"e1",tipo:"caminata",ubicacion:"Calle 7",detalle:"Trabajos de fortificación · desde 06:10",dato:"N41"},{id:"e2",tipo:"bloqueo-por-trabajos",ubicacion:"Calle 12",detalle:"Limpieza de calle · desde 05:40",dato:"Norte"},{id:"e3",tipo:"mantencion-de-linea",ubicacion:"L3",detalle:"Línea completa",dato:"hasta 07:00"}],D={title:"Organismos/Panel Eventos",component:c,tags:["autodocs"],args:{enCurso:T,onElegirEvento:o(),onArrastrarEvento:o(),onMantencion:o(),onAbrirEvento:o(),onCerrar:o(),onSoloTramo:o()},argTypes:{enCurso:{control:!1}},decorators:[e=>n.jsx("div",{style:{height:900,display:"flex"},children:n.jsx(e,{})})],parameters:{layout:"fullscreen",docs:{description:{component:`
Panel del ítem «Eventos» del menú lateral · Figma **Panel Eventos** (891:4900), versión 2.

- **Nuevo evento**, agrupado por impacto con los colores \`color/event/*\`:
  - **Restricciones de tránsito**: Bloqueo por trabajos y Reducción secundaria.
  - **Actividades en terreno**: Inspección de seguridad, Toma de muestra, Caminata y Acopio.
  - **Mantención**: Mantención de líneas, que abre su formulario (→) en vez de arrastrarse.
- Cada *Fila de evento* (⠿) se arrastra a la calle donde ocurre; con teclado, Enter o Espacio la deja lista para soltar.
- **Solo un tramo de la calle**: al soltar un bloqueo se elige desde qué zanja hasta cuál (abre *Popover · Tramo*).
- **En curso · N**: *Tarjetas de evento*; cada una abre el evento para editarlo o ubicarlo en el mapa.
- **Solo lectura**: solo la lista En curso.
        `}}},render:e=>{const[b,g]=j.useState(!1);return n.jsx(c,{...e,soloTramo:b,onSoloTramo:s=>{var i;(i=e.onSoloTramo)==null||i.call(e,s),g(s)}})}},a={},r={name:"Solo lectura",args:{soloLectura:!0}},t={name:"Sin eventos en curso",args:{enCurso:[]}};var l,m,d;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(d=(m=a.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var p,u,v;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Solo lectura',
  args: {
    soloLectura: true
  }
}`,...(v=(u=r.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};var E,S,f;t.parameters={...t.parameters,docs:{...(E=t.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Sin eventos en curso',
  args: {
    enCurso: []
  }
}`,...(f=(S=t.parameters)==null?void 0:S.docs)==null?void 0:f.source}}};const G=["Modificar","SoloLectura","SinEventos"];export{a as Modificar,t as SinEventos,r as SoloLectura,G as __namedExportsOrder,D as default};
