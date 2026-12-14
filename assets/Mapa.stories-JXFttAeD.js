import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as e}from"./dist-DH-M5T-F.js";import{M as y}from"./Mapa-CXo6ayQe.js";import{M as r,G as M,a as d}from"./Marcadores-DCy-X63s.js";import{T as b}from"./Taller-Bbq4KA7r.js";import{B as D}from"./ModoHistorico-CT2Os3Yl.js";import"./index-yBjzXJbu.js";import"./IconoEquipo-BfZKFQE1.js";import"./EncabezadoDeEvento-C7ttrK_E.js";import"./IconButton-BpVPYJ-a.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./createLucideIcon-My0-esmL.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./Scrollbar-CrWGMiaX.js";import"./grip-vertical-B_Cipi8k.js";import"./Button-CvyGxF7-.js";import"./DateTimePicker-lc-d3ae9.js";import"./Field-Cn0S9STa.js";import"./control.module-CrReD9Vi.js";import"./calendar-CQ0JHAYR.js";import"./history-B3q1dbf0.js";const T=[{id:"m1",x:230,y:185,contenido:o.jsx(r,{tipo:"dumper",estado:"operativo",codigo:"DP004",notificacion:1,onClick:e()})},{id:"m2",x:420,y:60,contenido:o.jsx(r,{tipo:"jumbo",estado:"estacionado",codigo:"JRS012",onClick:e()})},{id:"m3",x:700,y:75,contenido:o.jsx(r,{tipo:"lhd",estado:"fuera-de-servicio",codigo:"LHD007",notificacion:"alerta",onClick:e()})},{id:"m4",x:1e3,y:230,contenido:o.jsx(r,{tipo:"dumper",estado:"sin-posicionar",codigo:"DP031",onClick:e()})},{id:"g1",x:1030,y:520,contenido:o.jsx(M,{total:5,contieneFS:!0,onClick:e()})},{id:"v1",x:845,y:410,contenido:o.jsx(d,{tipo:"bloqueo-por-trabajos",onClick:e()})},{id:"v2",x:560,y:115,contenido:o.jsx(d,{tipo:"toma-de-muestra",onClick:e()})}],Y={title:"Organismos/Mapa",component:y,tags:["autodocs"],args:{elementos:T,alto:600},parameters:{layout:"fullscreen"},decorators:[C=>o.jsx("div",{style:{padding:16},children:o.jsx(C,{})})]},t={},a={name:"Con zoom (×2)",args:{defaultZoom:2}},i={name:"Con Taller fuera de calle",args:{children:o.jsx("div",{style:{position:"absolute",top:16,left:16},children:o.jsx(b,{nombre:"Taller de superficie",equipos:[{id:"t1",tipo:"dumper",estado:"fuera-de-servicio",codigo:"DP141",desde:"hace 2 h"},{id:"t2",tipo:"jumbo",estado:"estacionado",codigo:"JRS034",desde:"hace 1 h"}]})})}},s={name:"Modo histórico (solo lectura)",args:{soloLectura:!0,children:o.jsx("div",{style:{position:"absolute",top:16,left:"50%",transform:"translateX(-50%)"},children:o.jsx(D,{momento:"jue 12 nov · 14:00",onVolver:e()})})}};var n,c,m;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(m=(c=t.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var p,l,u;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Con zoom (×2)',
  args: {
    defaultZoom: 2
  }
}`,...(u=(l=a.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var f,x,g;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Con Taller fuera de calle',
  args: {
    children: <div style={{
      position: 'absolute',
      top: 16,
      left: 16
    }}>
        <Taller nombre="Taller de superficie" equipos={[{
        id: 't1',
        tipo: 'dumper',
        estado: 'fuera-de-servicio',
        codigo: 'DP141',
        desde: 'hace 2 h'
      }, {
        id: 't2',
        tipo: 'jumbo',
        estado: 'estacionado',
        codigo: 'JRS034',
        desde: 'hace 1 h'
      }]} />
      </div>
  }
}`,...(g=(x=i.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};var j,h,v;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Modo histórico (solo lectura)',
  args: {
    soloLectura: true,
    children: <div style={{
      position: 'absolute',
      top: 16,
      left: '50%',
      transform: 'translateX(-50%)'
    }}><BandaModoHistorico momento="jue 12 nov · 14:00" onVolver={fn()} /></div>
  }
}`,...(v=(h=s.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};const $=["Default","ConZoom","ConTaller","ModoHistorico"];export{i as ConTaller,a as ConZoom,t as Default,s as ModoHistorico,$ as __namedExportsOrder,Y as default};
