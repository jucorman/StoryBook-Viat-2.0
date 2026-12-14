import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as T}from"./dist-DH-M5T-F.js";import{M as o,a as z,G as s}from"./Marcadores-Bd1u0dTm.js";import{t as F}from"./EncabezadoDeEvento-C7ttrK_E.js";import"./index-yBjzXJbu.js";import"./IconoEquipo-BfZKFQE1.js";import"./Mapa.module-zpQ9IhOe.js";import"./IconButton-BpVPYJ-a.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./createLucideIcon-My0-esmL.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";const X={title:"Moléculas/Marcadores del mapa",component:o,tags:["autodocs"],args:{tipo:"dumper",estado:"operativo",numero:"004",vista:"chip",tamano:"normal",onClick:T()},argTypes:{tipo:{control:"inline-radio",options:["dumper","jumbo","lhd"]},estado:{control:"inline-radio",options:["sin-posicionar","operativo","estacionado","fuera-de-servicio"]},vista:{control:"inline-radio",options:["chip","circulo"]},tamano:{control:"inline-radio",options:["normal","grande","muy-grande","extra-grande"]}},parameters:{docs:{description:{component:"Marcador de equipo (1178:264), Grupo de marcadores (1182:57194) y Marcador de evento (2149:315253). El estado `sin-posicionar` se muestra como Pendiente (recién soltado)."}}},decorators:[a=>e.jsx("div",{style:{padding:24,background:"var(--color-map-background)"},children:e.jsx(a,{})})]},C=["dumper","jumbo","lhd"],O=["sin-posicionar","operativo","estacionado","fuera-de-servicio"],t={},n={name:"Matriz · tipo × estado",render:a=>e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, max-content)",gap:20},children:C.flatMap(r=>O.map(m=>e.jsx(o,{...a,tipo:r,estado:m},r+m)))})},i={name:"Tamaños",render:a=>e.jsx("div",{style:{display:"flex",gap:20,alignItems:"center"},children:["normal","grande","muy-grande","extra-grande"].map(r=>e.jsx(o,{...a,tamano:r},r))})},d={render:a=>e.jsxs("div",{style:{display:"flex",gap:24,alignItems:"center"},children:[e.jsx(o,{...a,seleccionado:!0}),e.jsx(o,{...a,cambioReciente:!0}),e.jsx(o,{...a,vista:"circulo"}),e.jsx(o,{...a,vista:"circulo",estado:"fuera-de-servicio"})]})},c={name:"Grupo de marcadores",render:()=>e.jsxs("div",{style:{display:"flex",gap:24,alignItems:"center"},children:[e.jsx(s,{total:5}),e.jsx(s,{total:5,contieneFS:!0}),e.jsx(s,{total:5,contieneFS:!0,tamano:28}),e.jsx(s,{total:5,tamano:28})]})},p={name:"Marcador de evento",render:()=>e.jsx("div",{style:{display:"grid",gap:16},children:[!1,!0].map(a=>e.jsx("div",{style:{display:"flex",gap:20,alignItems:"flex-end"},children:Object.keys(F).map(r=>e.jsx(z,{tipo:r,seleccionado:a},r))},String(a)))})};var l,u,g;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var v,x,y;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Matriz · tipo × estado',
  render: args => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(4, max-content)',
    gap: 20
  }}>
      {tipos.flatMap(t => estados.map(e => <MarcadorDeEquipo key={t + e} {...args} tipo={t} estado={e} />))}
    </div>
}`,...(y=(x=n.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var M,f,j;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Tamaños',
  render: args => <div style={{
    display: 'flex',
    gap: 20,
    alignItems: 'center'
  }}>
      {(['normal', 'grande', 'muy-grande', 'extra-grande'] as const).map(t => <MarcadorDeEquipo key={t} {...args} tamano={t} />)}
    </div>
}`,...(j=(f=i.parameters)==null?void 0:f.docs)==null?void 0:j.source}}};var E,D,S;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    gap: 24,
    alignItems: 'center'
  }}>
      <MarcadorDeEquipo {...args} seleccionado />
      <MarcadorDeEquipo {...args} cambioReciente />
      <MarcadorDeEquipo {...args} vista="circulo" />
      <MarcadorDeEquipo {...args} vista="circulo" estado="fuera-de-servicio" />
    </div>
}`,...(S=(D=d.parameters)==null?void 0:D.docs)==null?void 0:S.source}}};var h,G,k;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(k=(G=c.parameters)==null?void 0:G.docs)==null?void 0:k.source}}};var b,q,I;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(I=(q=p.parameters)==null?void 0:q.docs)==null?void 0:I.source}}};const Y=["Playground","Matriz","Tamanos","Variantes","Grupos","Eventos"];export{p as Eventos,c as Grupos,n as Matriz,t as Playground,i as Tamanos,d as Variantes,Y as __namedExportsOrder,X as default};
