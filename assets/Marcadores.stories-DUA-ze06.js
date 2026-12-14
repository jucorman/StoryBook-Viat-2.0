import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as h}from"./dist-DH-M5T-F.js";import{M as G,a as k,G as r,P as c}from"./Marcadores-upQuXKUb.js";import{t as I}from"./EncabezadoDeEvento-C7ttrK_E.js";import"./index-yBjzXJbu.js";import"./IconoEquipo-BfZKFQE1.js";import"./IconButton-BpVPYJ-a.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./createLucideIcon-My0-esmL.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";const K={title:"Moléculas/Marcadores del mapa",component:G,tags:["autodocs"],args:{tipo:"dumper",estado:"operativo",codigo:"DP004",notificacion:1,onClick:h()},argTypes:{tipo:{control:"inline-radio",options:["dumper","jumbo","lhd"]},estado:{control:"inline-radio",options:["operativo","estacionado","fuera-de-servicio","sin-posicionar"]}},parameters:{docs:{description:{component:"Marcador de equipo y Punto de notificación. Figma: frame `Marcador` (2554:52163) con `Market_equipos` (2554:385606) y `Punto de notificación` (2285:65169). El estado `sin-posicionar` es «No posicionado»."}}},decorators:[o=>e.jsx("div",{style:{padding:24,background:"var(--color-map-background)"},children:e.jsx(o,{})})]},b=["dumper","jumbo","lhd"],N=["fuera-de-servicio","estacionado","sin-posicionar","operativo"],F={dumper:"DP",jumbo:"JRS",lhd:"LHD"},t={},s={name:"Matriz · tipo × estado",render:()=>e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 80px)",gap:24,justifyItems:"center"},children:b.flatMap(o=>N.map(a=>e.jsx(G,{tipo:o,estado:a,codigo:`${F[o]}004`,notificacion:a==="fuera-de-servicio"?"alerta":1},o+a)))})},i={name:"Punto de notificación",render:()=>e.jsxs("div",{style:{display:"flex",gap:24,alignItems:"center"},children:[e.jsx(c,{valor:1}),e.jsx(c,{valor:"alerta",pulso:!1}),e.jsx(c,{valor:"alerta"})]})},n={name:"Grupo de marcadores",render:()=>e.jsxs("div",{style:{display:"flex",gap:24,alignItems:"center"},children:[e.jsx(r,{total:5}),e.jsx(r,{total:5,contieneFS:!0}),e.jsx(r,{total:5,contieneFS:!0,tamano:28}),e.jsx(r,{total:5,tamano:28})]})},d={name:"Marcador de evento",render:()=>e.jsx("div",{style:{display:"grid",gap:16},children:[!1,!0].map(o=>e.jsx("div",{style:{display:"flex",gap:20,alignItems:"flex-end"},children:Object.keys(I).map(a=>e.jsx(k,{tipo:a,seleccionado:o},a))},String(o)))})};var p,l,m;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(m=(l=t.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var u,f,g;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Matriz · tipo × estado',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 80px)',
    gap: 24,
    justifyItems: 'center'
  }}>
      {tipos.flatMap(t => estados.map(e => <MarcadorDeEquipo key={t + e} tipo={t} estado={e} codigo={\`\${prefijo[t]}004\`} notificacion={e === 'fuera-de-servicio' ? 'alerta' : 1} />))}
    </div>
}`,...(g=(f=s.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};var v,y,x;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Punto de notificación',
  render: () => <div style={{
    display: 'flex',
    gap: 24,
    alignItems: 'center'
  }}>
      <PuntoDeNotificacion valor={1} />
      <PuntoDeNotificacion valor="alerta" pulso={false} />
      <PuntoDeNotificacion valor="alerta" />
    </div>
}`,...(x=(y=i.parameters)==null?void 0:y.docs)==null?void 0:x.source}}};var j,M,D;n.parameters={...n.parameters,docs:{...(j=n.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Grupo de marcadores',
  render: () => <div style={{
    display: 'flex',
    gap: 24,
    alignItems: 'center'
  }}>
      <GrupoDeMarcadores total={5} />
      <GrupoDeMarcadores total={5} contieneFS />
      <GrupoDeMarcadores total={5} contieneFS tamano={28} />
      <GrupoDeMarcadores total={5} tamano={28} />
    </div>
}`,...(D=(M=n.parameters)==null?void 0:M.docs)==null?void 0:D.source}}};var P,E,S;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Marcador de evento',
  render: () => <div style={{
    display: 'grid',
    gap: 16
  }}>
      {[false, true].map(sel => <div key={String(sel)} style={{
      display: 'flex',
      gap: 20,
      alignItems: 'flex-end'
    }}>
          {(Object.keys(tiposDeEvento) as TipoEvento[]).map(t => <MarcadorDeEvento key={t} tipo={t} seleccionado={sel} />)}
        </div>)}
    </div>
}`,...(S=(E=d.parameters)==null?void 0:E.docs)==null?void 0:S.source}}};const Q=["Playground","Matriz","PuntosDeNotificacion","Grupos","Eventos"];export{d as Eventos,n as Grupos,s as Matriz,t as Playground,i as PuntosDeNotificacion,Q as __namedExportsOrder,K as default};
