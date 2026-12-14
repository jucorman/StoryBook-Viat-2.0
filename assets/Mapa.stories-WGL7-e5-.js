import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as o}from"./dist-DH-M5T-F.js";import{s as a,M as s,G as V,a as p}from"./Marcadores-upQuXKUb.js";import{T as z}from"./Taller--nMywgOt.js";import{B as H}from"./ModoHistorico-CT2Os3Yl.js";import"./index-yBjzXJbu.js";import"./IconoEquipo-BfZKFQE1.js";import"./EncabezadoDeEvento-C7ttrK_E.js";import"./IconButton-BpVPYJ-a.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./createLucideIcon-My0-esmL.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./Scrollbar-CrWGMiaX.js";import"./grip-vertical-B_Cipi8k.js";import"./Button-CvyGxF7-.js";import"./DateTimePicker-lc-d3ae9.js";import"./Field-Cn0S9STa.js";import"./control.module-CrReD9Vi.js";import"./calendar-CQ0JHAYR.js";import"./history-B3q1dbf0.js";const L=""+new URL("nivel-de-acarreo-CrrsCIl3.svg",import.meta.url).href,u=1100,f=639;function q({elementos:l=[],children:c,defaultZoom:D=1,soloLectura:m,alto:N=560,label:k="Mapa del nivel de acarreo"}){const R=D;return e.jsxs("div",{className:a.mapa,style:{height:N},role:"region","aria-label":k,"aria-readonly":m||void 0,children:[e.jsxs("div",{className:a.mapaLienzo,style:{width:`${R*100}%`,aspectRatio:`${u} / ${f}`},children:[e.jsx("img",{src:L,alt:"",className:a.mapaPlano,draggable:!1}),l.map(r=>e.jsx("div",{className:a.mapaElemento,style:{left:`${r.x/u*100}%`,top:`${r.y/f*100}%`,pointerEvents:m?"none":void 0},children:r.contenido},r.id))]}),c&&e.jsx("div",{className:a.mapaCapa,children:c})]})}q.__docgenInfo={description:"Base del mapa del nivel de acarreo: plano de calles exportado de Figma, grilla de puntos y una capa\nde elementos posicionados en coordenadas del plano. Se puede desplazar (scroll) cuando hay zoom.\nFigma: `Mapa` · `nivel de acarreo` (1507:131576). El plano real lo entregará el sistema GIS de la mina;\neste SVG es el de referencia del diseño.",methods:[],displayName:"Mapa",props:{elementos:{required:!1,tsType:{name:"Array",elements:[{name:"ElementoEnMapa"}],raw:"ElementoEnMapa[]"},description:"Marcadores, grupos y eventos ubicados sobre el plano.",defaultValue:{value:"[]",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:"Capa libre por encima (lugares fuera de calle, leyenda, banda del modo histórico…)."},defaultZoom:{required:!1,tsType:{name:"number"},description:"Zoom inicial (1 = plano completo).",defaultValue:{value:"1",computed:!1}},soloLectura:{required:!1,tsType:{name:"boolean"},description:"Solo lectura (modo histórico): sin arrastre ni selección."},alto:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"560",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Etiqueta accesible del mapa.",defaultValue:{value:"'Mapa del nivel de acarreo'",computed:!1}}}};const Z=[{id:"m1",x:230,y:185,contenido:e.jsx(s,{tipo:"dumper",estado:"operativo",codigo:"DP004",notificacion:1,onClick:o()})},{id:"m2",x:420,y:60,contenido:e.jsx(s,{tipo:"jumbo",estado:"estacionado",codigo:"JRS012",onClick:o()})},{id:"m3",x:700,y:75,contenido:e.jsx(s,{tipo:"lhd",estado:"fuera-de-servicio",codigo:"LHD007",notificacion:"alerta",onClick:o()})},{id:"m4",x:1e3,y:230,contenido:e.jsx(s,{tipo:"dumper",estado:"sin-posicionar",codigo:"DP031",onClick:o()})},{id:"g1",x:1030,y:520,contenido:e.jsx(V,{total:5,contieneFS:!0,onClick:o()})},{id:"v1",x:845,y:410,contenido:e.jsx(p,{tipo:"bloqueo-por-trabajos",onClick:o()})},{id:"v2",x:560,y:115,contenido:e.jsx(p,{tipo:"toma-de-muestra",onClick:o()})}],de={title:"Organismos/Mapa",component:q,tags:["autodocs"],args:{elementos:Z,alto:600},parameters:{layout:"fullscreen"},decorators:[l=>e.jsx("div",{style:{padding:16},children:e.jsx(l,{})})]},t={},i={name:"Con zoom (×2)",args:{defaultZoom:2}},n={name:"Con Taller fuera de calle",args:{children:e.jsx("div",{style:{position:"absolute",top:16,left:16},children:e.jsx(z,{nombre:"Taller de superficie",equipos:[{id:"t1",tipo:"dumper",estado:"fuera-de-servicio",codigo:"DP141",desde:"hace 2 h"},{id:"t2",tipo:"jumbo",estado:"estacionado",codigo:"JRS034",desde:"hace 1 h"}]})})}},d={name:"Modo histórico (solo lectura)",args:{soloLectura:!0,children:e.jsx("div",{style:{position:"absolute",top:16,left:"50%",transform:"translateX(-50%)"},children:e.jsx(H,{momento:"jue 12 nov · 14:00",onVolver:o()})})}};var g,v,x;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(x=(v=t.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var y,h,j;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Con zoom (×2)',
  args: {
    defaultZoom: 2
  }
}`,...(j=(h=i.parameters)==null?void 0:h.docs)==null?void 0:j.source}}};var b,C,M;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(M=(C=n.parameters)==null?void 0:C.docs)==null?void 0:M.source}}};var T,E,S;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
}`,...(S=(E=d.parameters)==null?void 0:E.docs)==null?void 0:S.source}}};const le=["Default","ConZoom","ConTaller","ModoHistorico"];export{n as ConTaller,i as ConZoom,t as Default,d as ModoHistorico,le as __namedExportsOrder,de as default};
