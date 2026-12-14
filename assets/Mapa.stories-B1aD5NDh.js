import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as o}from"./dist-DH-M5T-F.js";import{s as a}from"./Mapa.module-zpQ9IhOe.js";import{M as s,G as z,a as p}from"./Marcadores-Bd1u0dTm.js";import{L as Z}from"./Lugares-CAmiM1fd.js";import{B as D}from"./ModoHistorico-CT2Os3Yl.js";import"./index-yBjzXJbu.js";import"./IconoEquipo-BfZKFQE1.js";import"./EncabezadoDeEvento-C7ttrK_E.js";import"./IconButton-BpVPYJ-a.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./createLucideIcon-My0-esmL.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";import"./Button-CvyGxF7-.js";import"./DateTimePicker-lc-d3ae9.js";import"./Field-Cn0S9STa.js";import"./control.module-CrReD9Vi.js";import"./calendar-CQ0JHAYR.js";import"./history-B3q1dbf0.js";const H=""+new URL("nivel-de-acarreo-CrrsCIl3.svg",import.meta.url).href,u=1100,f=639;function S({elementos:d=[],children:m,defaultZoom:L=1,soloLectura:c,alto:N=560,label:k="Mapa del nivel de acarreo"}){const V=L;return e.jsxs("div",{className:a.mapa,style:{height:N},role:"region","aria-label":k,"aria-readonly":c||void 0,children:[e.jsxs("div",{className:a.mapaLienzo,style:{width:`${V*100}%`,aspectRatio:`${u} / ${f}`},children:[e.jsx("img",{src:H,alt:"",className:a.mapaPlano,draggable:!1}),d.map(r=>e.jsx("div",{className:a.mapaElemento,style:{left:`${r.x/u*100}%`,top:`${r.y/f*100}%`,pointerEvents:c?"none":void 0},children:r.contenido},r.id))]}),m&&e.jsx("div",{className:a.mapaCapa,children:m})]})}S.__docgenInfo={description:"Base del mapa del nivel de acarreo: plano de calles exportado de Figma, grilla de puntos y una capa\nde elementos posicionados en coordenadas del plano. Se puede desplazar (scroll) cuando hay zoom.\nFigma: `Mapa` · `nivel de acarreo` (1507:131576). El plano real lo entregará el sistema GIS de la mina;\neste SVG es el de referencia del diseño.",methods:[],displayName:"Mapa",props:{elementos:{required:!1,tsType:{name:"Array",elements:[{name:"ElementoEnMapa"}],raw:"ElementoEnMapa[]"},description:"Marcadores, grupos y eventos ubicados sobre el plano.",defaultValue:{value:"[]",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:"Capa libre por encima (lugares fuera de calle, leyenda, banda del modo histórico…)."},defaultZoom:{required:!1,tsType:{name:"number"},description:"Zoom inicial (1 = plano completo).",defaultValue:{value:"1",computed:!1}},soloLectura:{required:!1,tsType:{name:"boolean"},description:"Solo lectura (modo histórico): sin arrastre ni selección."},alto:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"560",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Etiqueta accesible del mapa.",defaultValue:{value:"'Mapa del nivel de acarreo'",computed:!1}}}};const R=[{id:"m1",x:230,y:185,contenido:e.jsx(s,{tipo:"dumper",estado:"operativo",numero:"004",onClick:o()})},{id:"m2",x:420,y:60,contenido:e.jsx(s,{tipo:"jumbo",estado:"estacionado",numero:"012",onClick:o()})},{id:"m3",x:700,y:75,contenido:e.jsx(s,{tipo:"lhd",estado:"fuera-de-servicio",numero:"007",seleccionado:!0,onClick:o()})},{id:"m4",x:1e3,y:230,contenido:e.jsx(s,{tipo:"dumper",estado:"operativo",numero:"031",vista:"circulo",cambioReciente:!0,onClick:o()})},{id:"g1",x:1030,y:520,contenido:e.jsx(z,{total:5,contieneFS:!0,onClick:o()})},{id:"v1",x:845,y:410,contenido:e.jsx(p,{tipo:"bloqueo-por-trabajos",onClick:o()})},{id:"v2",x:560,y:115,contenido:e.jsx(p,{tipo:"toma-de-muestra",onClick:o()})}],ie={title:"Organismos/Mapa",component:S,tags:["autodocs"],args:{elementos:R,alto:600},parameters:{layout:"fullscreen"},decorators:[d=>e.jsx("div",{style:{padding:16},children:e.jsx(d,{})})]},t={},i={name:"Con zoom (×2)",args:{defaultZoom:2}},n={name:"Con Taller fuera de calle",args:{children:e.jsx("div",{style:{position:"absolute",top:16,left:16},children:e.jsx(Z,{nombre:"Taller de superficie",equipos:[{id:"t1",tipo:"dumper",estado:"fuera-de-servicio",numero:"141"},{id:"t2",tipo:"jumbo",estado:"fuera-de-servicio",numero:"034"}]})})}},l={name:"Modo histórico (solo lectura)",args:{soloLectura:!0,children:e.jsx("div",{style:{position:"absolute",top:16,left:"50%",transform:"translateX(-50%)"},children:e.jsx(D,{momento:"jue 12 nov · 14:00",onVolver:o()})})}};var v,g,x;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:"{}",...(x=(g=t.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var y,j,b;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Con zoom (×2)',
  args: {
    defaultZoom: 2
  }
}`,...(b=(j=i.parameters)==null?void 0:j.docs)==null?void 0:b.source}}};var h,C,M;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Con Taller fuera de calle',
  args: {
    children: <div style={{
      position: 'absolute',
      top: 16,
      left: 16
    }}>
        <LugarTaller nombre="Taller de superficie" equipos={[{
        id: 't1',
        tipo: 'dumper',
        estado: 'fuera-de-servicio',
        numero: '141'
      }, {
        id: 't2',
        tipo: 'jumbo',
        estado: 'fuera-de-servicio',
        numero: '034'
      }]} />
      </div>
  }
}`,...(M=(C=n.parameters)==null?void 0:C.docs)==null?void 0:M.source}}};var T,E,q;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
}`,...(q=(E=l.parameters)==null?void 0:E.docs)==null?void 0:q.source}}};const ne=["Default","ConZoom","ConTaller","ModoHistorico"];export{n as ConTaller,i as ConZoom,t as Default,l as ModoHistorico,ne as __namedExportsOrder,ie as default};
