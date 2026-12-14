import{fn as r}from"./dist-DH-M5T-F.js";import{P as u}from"./PopoverTramo-DDGnDNZM.js";import"./jsx-runtime-Cf8x2fCZ.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Popover-98_k1NNG.js";import"./EncabezadoDeEvento-C7ttrK_E.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./createLucideIcon-My0-esmL.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";import"./RielDeZanjas-DGyOPg32.js";import"./Tooltip-B2eS1TPS.js";import"./Link-BuHIIpmA.js";import"./Button-CvyGxF7-.js";import"./Aviso-DkFw5sNE.js";import"./triangle-alert-Du4ufqSq.js";import"./popoverParts.module-BTi2Kj0w.js";const h={title:"Organismos/Popover · Tramo",component:u,tags:["autodocs"],args:{calle:"Calle 7",nivel:"N41",total:24,defaultValue:[4,12],onConfirm:r(),onCancel:r()},parameters:{docs:{description:{component:`
Popover anclado a la calle para elegir el tramo de un **bloqueo parcial** (solo monitor) · Figma **Popover · Tramo** (1393:11297).

**Qué → dónde → cuánto.** Un solo control: el Riel de zanjas.
- «Desde» se precarga donde se soltó el evento (\`defaultValue\`).
- **Resultado, botón y riel** comparten un mismo valor: «Z4 → Z12» y «Confirmar Z4–Z12».
- **Bloquear calle completa** llena Z1–Zn; se deshace con **Volver a Z4–Z12**.
- **Conflicto**: si la calle ya tiene un bloqueo, un Aviso de advertencia explica que se reemplaza.
- Esc o la ✕ cancelan.

Compuesto por: Encabezado de evento, Riel de zanjas (Tirador + Tooltip), Enlace, Button y Aviso.
        `}}}},o={},e={name:"Calle completa",args:{defaultValue:[1,24]}},a={args:{defaultValue:[1,24],conflicto:"Z15–Z18"}};var t,l,s;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:"{}",...(s=(l=o.parameters)==null?void 0:l.docs)==null?void 0:s.source}}};var n,m,p;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Calle completa',
  args: {
    defaultValue: [1, 24]
  }
}`,...(p=(m=e.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var c,i,d;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    defaultValue: [1, 24],
    conflicto: 'Z15–Z18'
  }
}`,...(d=(i=a.parameters)==null?void 0:i.docs)==null?void 0:d.source}}};const D=["Reposo","CalleCompleta","Conflicto"];export{e as CalleCompleta,a as Conflicto,o as Reposo,D as __namedExportsOrder,h as default};
