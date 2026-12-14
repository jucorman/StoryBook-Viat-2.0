import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{r as k}from"./index-G8LIXM5I.js";import{fn as n}from"./dist-DH-M5T-F.js";import{P as J,G as S}from"./PanelEquipos-CuF61et6.js";import{F as f}from"./FilaDeEquipo-qcM-yn3W.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./chevron-down-BYD9qMRS.js";import"./createLucideIcon-My0-esmL.js";import"./chevron-right-oOeKGYwk.js";import"./x-BL2uo48O.js";import"./search-BuOKgHIA.js";import"./IconoEquipo-BfZKFQE1.js";import"./Badge-DhpCczyl.js";import"./Link-BuHIIpmA.js";import"./grip-vertical-B_Cipi8k.js";const B=["dumper","lhd","jumbo"],I={dumper:"Dumper",lhd:"LH",jumbo:"Jumbo"},N=["por ti","por J. Sánchez","por L. Gómez","por P. Martínez"],H=["Norte","Sur","Este","Oeste"];function L({fs:o,op:a,est:s}){return Array.from({length:50},(i,e)=>{const t=B[e%3],g=e<o?"fuera-de-servicio":e<o+a?"operativo":e<o+a+s?"estacionado":"sin-posicionar",v=10+e*37%90;return{id:`${t}-${v}-${e}`,nombre:`${I[t]} ${v}`,tipo:t,estado:g,...g==="sin-posicionar"?{}:{detalle:`Calle ${e%30+1} · ${N[e%4]}`,sector:H[e%4]},...e===0?{notificacion:"alerta"}:e===o+1?{notificacion:2}:{}}})}const _=L({fs:4,op:33,est:10}),R=L({fs:0,op:0,est:0}),uo={title:"Organismos/Panel Equipos",component:J,tags:["autodocs"],args:{equipos:_,onSeleccionar:n(),onCambiarOperador:n(),onArrastrar:n(),onCerrar:n()},argTypes:{fase:{control:"inline-radio",options:[void 0,"puesta-en-marcha","turno-en-curso"]},equipos:{control:!1}},decorators:[o=>r.jsx("div",{style:{height:760,display:"flex"},children:r.jsx(o,{})})],parameters:{layout:"fullscreen",docs:{description:{component:`
Panel lateral de equipos del turno · Figma **Panel Equipos** (917:1274), **Grupo de equipos** (1721:6902), **Grupo · Sin posicionar** (1617:2753) y **Panel Equipos · Cargando** (1842:5730).

**Fases**
- **Puesta en marcha** (mapa casi vacío): *Sin posicionar* abierto y primero, con la instrucción, un buscador que filtra por número (p. ej. «D27»), filas arrastrables al mapa y «Ver los N equipos ↓» si la lista viene recortada.
- **Turno en curso**: Fuera de servicio (abierto si hay alguno) → Operativos (con «Cambiar operador») → Estacionados; *Sin posicionar* compacto al final.
- Si no se indica la fase, se elige sola: *Puesta en marcha* si más del 25% está sin posicionar (regla sugerida en Figma, por validar).

**Estados diferenciados (16 nov)**: cada grupo lleva indicador de estado en el encabezado, conteo en color de etiqueta y franja izquierda de 3px con \`color/marker/*\` sobre un fondo suave.

**Solo lectura**: sin arrastre ni «Cambiar operador»; el subtítulo lo indica.

Cada grupo es un botón con \`aria-expanded\`; las filas se activan con Enter o Espacio.
        `}}}},c={name:"Turno en curso"},p={name:"Puesta en marcha",args:{equipos:R}},u={name:"Solo lectura",args:{soloLectura:!0}},d={args:{cargando:!0}},l={name:"Con selección",render:o=>{const[a,s]=k.useState(_[1].id);return r.jsx(J,{...o,equipoActivo:a,onSeleccionar:i=>{var e;(e=o.onSeleccionar)==null||e.call(o,i),s(t=>t===i.id?null:i.id)}})}},m={name:"Matriz · Grupo de equipos",parameters:{layout:"padded",controls:{disable:!0}},decorators:[o=>r.jsx(o,{})],render:()=>r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 288px)",gap:16,alignItems:"start"},children:[["fuera-de-servicio","Fuera de servicio",2],["operativo","Operativos",33],["estacionado","Estacionados",8],["sin-posicionar","Sin posicionar",3]].map(([o,a,s])=>r.jsxs("div",{style:{display:"grid",gap:12},children:[r.jsx(S,{estado:o,titulo:a,conteo:s}),r.jsxs(S,{estado:o,titulo:a,conteo:s,defaultAbierto:!0,children:[r.jsx(f,{nombre:"Jumbo 009",tipo:"jumbo",estado:o,detalle:"Calle 14 · por ti",sector:"MB S2"}),r.jsx(f,{nombre:"Dumper 342",tipo:"dumper",estado:o,detalle:"Calle 32 · por J. Sánchez",sector:"Este"})]})]},o))})};var b,E,q;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Turno en curso'
}`,...(q=(E=c.parameters)==null?void 0:E.docs)==null?void 0:q.source}}};var y,C,h;p.parameters={...p.parameters,docs:{...(y=p.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Puesta en marcha',
  args: {
    equipos: inicio
  }
}`,...(h=(C=p.parameters)==null?void 0:C.docs)==null?void 0:h.source}}};var x,j,P;u.parameters={...u.parameters,docs:{...(x=u.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Solo lectura',
  args: {
    soloLectura: true
  }
}`,...(P=(j=u.parameters)==null?void 0:j.docs)==null?void 0:P.source}}};var G,z,D;d.parameters={...d.parameters,docs:{...(G=d.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    cargando: true
  }
}`,...(D=(z=d.parameters)==null?void 0:z.docs)==null?void 0:D.source}}};var F,A,M;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Con selección',
  render: args => {
    const [activo, setActivo] = useState<string | null>(enCurso[1].id);
    return <PanelEquipos {...args} equipoActivo={activo} onSeleccionar={e => {
      args.onSeleccionar?.(e);
      setActivo(a => a === e.id ? null : e.id);
    }} />;
  }
}`,...(M=(A=l.parameters)==null?void 0:A.docs)==null?void 0:M.source}}};var T,O,$;m.parameters={...m.parameters,docs:{...(T=m.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Matriz · Grupo de equipos',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 288px)',
    gap: 16,
    alignItems: 'start'
  }}>
      {([['fuera-de-servicio', 'Fuera de servicio', 2], ['operativo', 'Operativos', 33], ['estacionado', 'Estacionados', 8], ['sin-posicionar', 'Sin posicionar', 3]] as const).map(([estado, titulo, conteo]) => <div key={estado} style={{
      display: 'grid',
      gap: 12
    }}>
          <GrupoDeEquipos estado={estado} titulo={titulo} conteo={conteo} />
          <GrupoDeEquipos estado={estado} titulo={titulo} conteo={conteo} defaultAbierto>
            <FilaDeEquipo nombre="Jumbo 009" tipo="jumbo" estado={estado} detalle="Calle 14 · por ti" sector="MB S2" />
            <FilaDeEquipo nombre="Dumper 342" tipo="dumper" estado={estado} detalle="Calle 32 · por J. Sánchez" sector="Este" />
          </GrupoDeEquipos>
        </div>)}
    </div>
}`,...($=(O=m.parameters)==null?void 0:O.docs)==null?void 0:$.source}}};const lo=["TurnoEnCurso","PuestaEnMarcha","SoloLectura","Cargando","ConSeleccion","MatrizGrupo"];export{d as Cargando,l as ConSeleccion,m as MatrizGrupo,p as PuestaEnMarcha,u as SoloLectura,c as TurnoEnCurso,lo as __namedExportsOrder,uo as default};
