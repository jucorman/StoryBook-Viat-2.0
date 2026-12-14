import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{r as j}from"./index-G8LIXM5I.js";import{fn as n}from"./dist-DH-M5T-F.js";import{T as E}from"./Taller-Bbq4KA7r.js";import{Z as c}from"./ZonaDeServicio-KWI5fBSm.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./IconoEquipo-BfZKFQE1.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./Scrollbar-CrWGMiaX.js";import"./Marcadores-DCy-X63s.js";import"./EncabezadoDeEvento-C7ttrK_E.js";import"./wrench-Ca3CLwtm.js";import"./createLucideIcon-My0-esmL.js";import"./mountain-CCvotAEF.js";import"./x-BL2uo48O.js";import"./grip-vertical-B_Cipi8k.js";const s=[{id:"e1",tipo:"dumper",estado:"fuera-de-servicio",codigo:"DP044",desde:"hace 3 h",novedades:1},{id:"e2",tipo:"dumper",estado:"fuera-de-servicio",codigo:"DP025",desde:"hace 5 h"},{id:"e3",tipo:"dumper",estado:"fuera-de-servicio",codigo:"DP024",desde:"hace 40 min",novedades:1},{id:"e4",tipo:"dumper",estado:"fuera-de-servicio",codigo:"DP053",desde:"hace 1 h"},{id:"e5",tipo:"dumper",estado:"fuera-de-servicio",codigo:"DP102",desde:"hace 7 h"},{id:"e6",tipo:"dumper",estado:"fuera-de-servicio",codigo:"DP012",desde:"hace 2 h"},{id:"e7",tipo:"dumper",estado:"estacionado",codigo:"DP027",desde:"hace 25 min"},{id:"e8",tipo:"dumper",estado:"estacionado",codigo:"DP021",desde:"hace 1 h"},{id:"e9",tipo:"dumper",estado:"estacionado",codigo:"DP018",desde:"hace 4 h"},{id:"e10",tipo:"jumbo",estado:"operativo",codigo:"JRS004",desde:"hace 10 min"},{id:"e11",tipo:"lhd",estado:"operativo",codigo:"LHD007",desde:"hace 15 min"}],N={title:"Moléculas/Taller",component:E,tags:["autodocs"],args:{nombre:"Taller de superficie",equipos:s,onSoltar:n(),onSeleccionarEquipo:n()},parameters:{docs:{description:{component:"Taller y zonas de servicio fuera de calle, dibujados a escala del mapa. Arrastra un equipo encima para ver «Soltar aquí». Figma: página «Lugar del mapa · Taller» (2323:10), componente `Taller` (2756:539471)."}}},decorators:[d=>o.jsx("div",{style:{padding:24,minHeight:620,background:"var(--color-map-background)"},children:o.jsx(d,{})})]},r={},a={name:"Cuando entra el marker",args:{soltando:!0}},i={args:{defaultAbierto:!0}},k=["Chancado","Trasvasije","Hundimiento","Ventilación","M3","Taller patio 40"],t={name:"Zonas de servicio",render:()=>{const[d,q]=j.useState(null),x={Chancado:[s[9]],Hundimiento:[s[0],s[6]]};return o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 170px)",gap:8},children:[k.map(e=>o.jsx(c,{nombre:e,equipos:x[e]??[],abierta:d===e,onClick:()=>q(T=>T===e?null:e),onSoltar:n()},e)),o.jsx(c,{nombre:"Hundimiento",equipos:[],soltando:!0})]})}};var p,m,u;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(u=(m=r.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var l,g,h;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Cuando entra el marker',
  args: {
    soltando: true
  }
}`,...(h=(g=a.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var v,b,f;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    defaultAbierto: true
  }
}`,...(f=(b=i.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};var S,D,C;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Zonas de servicio',
  render: () => {
    const [abierta, setAbierta] = useState<string | null>(null);
    const contenido: Record<string, EquipoEnTaller[]> = {
      Chancado: [equipos[9]],
      Hundimiento: [equipos[0], equipos[6]]
    };
    return <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 170px)',
      gap: 8
    }}>
        {zonas.map(z => <ZonaDeServicio key={z} nombre={z} equipos={contenido[z] ?? []} abierta={abierta === z} onClick={() => setAbierta(a => a === z ? null : z)} onSoltar={fn()} />)}
        <ZonaDeServicio nombre="Hundimiento" equipos={[]} soltando />
      </div>;
  }
}`,...(C=(D=t.parameters)==null?void 0:D.docs)==null?void 0:C.source}}};const Q=["Cerrado","CuandoEntraElMarker","Abierto","ZonasDeServicio"];export{i as Abierto,r as Cerrado,a as CuandoEntraElMarker,t as ZonasDeServicio,Q as __namedExportsOrder,N as default};
