import{j as s}from"./jsx-runtime-Cf8x2fCZ.js";import{r as A}from"./index-G8LIXM5I.js";import{fn as e}from"./dist-DH-M5T-F.js";import{P as x}from"./PanelVistaGeneral-B36RL0F_.js";import{t as F,r as j,l as E,s as P,a as V,c as h,b as y}from"./datos-DnhBM07r.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./Link-BuHIIpmA.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./PanelLateral-CGOMbt8z.js";import"./x-BL2uo48O.js";import"./createLucideIcon-My0-esmL.js";import"./wrench-Ca3CLwtm.js";import"./maximize-2-DIrc41vI.js";import"./triangle-alert-Du4ufqSq.js";import"./chevron-down-BYD9qMRS.js";import"./chevron-right-oOeKGYwk.js";const Q={title:"Organismos/Panel Vista general",component:x,tags:["autodocs"],args:{subtitulo:"Norte · Turno A · Actualizado 14:32",conteos:h,atencion:V,totalAtencion:9,cambios:y.slice(0,3),totalCambios:5,sectores:P,lineas:E,restricciones:j,tipos:F,onFiltrar:e(),onSeleccionarCambio:e(),onVerCambios:e(),onSector:e(),onExpandir:e()},decorators:[t=>s.jsx("div",{style:{height:1e3,display:"flex"},children:s.jsx(t,{})})],parameters:{layout:"fullscreen",docs:{description:{component:"Resumen del nivel en 320px. Las tarjetas filtran el mapa por estado; las filas de cambio centran el mapa en el equipo; el ícono ⤢ abre la vista expandida. Figma: `Panel Vista general` (807:10)."}}}},o={},r={name:"Sin fuera de servicio",args:{conteos:{operativo:40,estacionado:8,"fuera-de-servicio":0,"sin-posicionar":0},totalAtencion:0,atencion:[]}},a={render:t=>{const[v,S]=A.useState(null);return s.jsx(x,{...t,filtro:v,onFiltrar:n=>S(b=>b===n?null:n)})}};var i,c,l;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var m,p,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Sin fuera de servicio',
  args: {
    conteos: {
      operativo: 40,
      estacionado: 8,
      'fuera-de-servicio': 0,
      'sin-posicionar': 0
    },
    totalAtencion: 0,
    atencion: []
  }
}`,...(u=(p=r.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var d,f,g;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: args => {
    const [filtro, setFiltro] = useState<EstadoEquipo | null>(null);
    return <PanelVistaGeneral {...args} filtro={filtro} onFiltrar={e => setFiltro(f => f === e ? null : e)} />;
  }
}`,...(g=(f=a.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};const U=["Default","SinAlertas","Interactivo"];export{o as Default,a as Interactivo,r as SinAlertas,U as __namedExportsOrder,Q as default};
