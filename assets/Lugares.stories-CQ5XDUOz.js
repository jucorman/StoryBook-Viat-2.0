import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{r as h}from"./index-G8LIXM5I.js";import{fn as u}from"./dist-DH-M5T-F.js";import{L as k,a as d}from"./Lugares-CAmiM1fd.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Marcadores-Bd1u0dTm.js";import"./IconoEquipo-BfZKFQE1.js";import"./EncabezadoDeEvento-C7ttrK_E.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./wrench-Ca3CLwtm.js";import"./createLucideIcon-My0-esmL.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";import"./Mapa.module-zpQ9IhOe.js";const n=[{id:"e1",tipo:"dumper",estado:"fuera-de-servicio",numero:"141"},{id:"e2",tipo:"dumper",estado:"fuera-de-servicio",numero:"379"},{id:"e3",tipo:"dumper",estado:"estacionado",numero:"420"},{id:"e4",tipo:"jumbo",estado:"fuera-de-servicio",numero:"034"},{id:"e5",tipo:"dumper",estado:"operativo",numero:"106"}],Q={title:"Moléculas/Lugar del mapa",component:k,tags:["autodocs"],args:{nombre:"Taller de superficie",equipos:n,onSoltar:u(),onSeleccionarEquipo:u()},parameters:{docs:{description:{component:"Lugares fuera de calle, dibujados a escala del mapa como un macrobloque. Arrastra un equipo encima para ver «Soltar aquí». Figma: `Lugar del mapa · Taller` (2323:10)."}}},decorators:[p=>r.jsx("div",{style:{padding:24,background:"var(--color-map-background)"},children:r.jsx(p,{})})]},o={},a={args:{defaultAbierto:!0}},s={args:{soltando:!0}},t={name:"Sin equipos",args:{nombre:"Taller",equipos:[]}},H=["Chancado","Trasvasije","Hundimiento","Ventilación","M3","Taller patio 40"],i={name:"Zonas de servicio",render:()=>{const[p,E]=h.useState(null),Z={Chancado:[n[4]],Hundimiento:[n[0],n[2]]};return r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 170px)",gap:8},children:[H.map(e=>r.jsx(d,{nombre:e,equipos:Z[e]??[],abierta:p===e,onClick:()=>E(y=>y===e?null:e),onSoltar:u()},e)),r.jsx(d,{nombre:"Hundimiento",equipos:[],soltando:!0})]})}};var m,c,l;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var g,b,S;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    defaultAbierto: true
  }
}`,...(S=(b=a.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};var q,f,v;s.parameters={...s.parameters,docs:{...(q=s.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    soltando: true
  }
}`,...(v=(f=s.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var x,j,C;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Sin equipos',
  args: {
    nombre: 'Taller',
    equipos: []
  }
}`,...(C=(j=t.parameters)==null?void 0:j.docs)==null?void 0:C.source}}};var L,T,A;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Zonas de servicio',
  render: () => {
    const [abierta, setAbierta] = useState<string | null>(null);
    const contenido: Record<string, EquipoEnLugar[]> = {
      Chancado: [equipos[4]],
      Hundimiento: [equipos[0], equipos[2]]
    };
    return <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 170px)',
      gap: 8
    }}>
        {zonas.map(z => <LugarZona key={z} nombre={z} equipos={contenido[z] ?? []} abierta={abierta === z} onClick={() => setAbierta(a => a === z ? null : z)} onSoltar={fn()} />)}
        <LugarZona nombre="Hundimiento" equipos={[]} soltando />
      </div>;
  }
}`,...(A=(T=i.parameters)==null?void 0:T.docs)==null?void 0:A.source}}};const U=["Cerrado","Abierto","Soltar","SinEquipos","ZonasDeServicio"];export{a as Abierto,o as Cerrado,t as SinEquipos,s as Soltar,i as ZonasDeServicio,U as __namedExportsOrder,Q as default};
