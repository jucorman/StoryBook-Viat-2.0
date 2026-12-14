import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{r as l}from"./index-G8LIXM5I.js";import{fn as i}from"./dist-DH-M5T-F.js";import{B as M,M as S,S as b}from"./ModoHistorico-CT2Os3Yl.js";import{B as V}from"./Button-CvyGxF7-.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconButton-BpVPYJ-a.js";import"./Icon-PX5xbyBP.js";import"./DateTimePicker-lc-d3ae9.js";import"./Field-Cn0S9STa.js";import"./control.module-CrReD9Vi.js";import"./calendar-CQ0JHAYR.js";import"./createLucideIcon-My0-esmL.js";import"./history-B3q1dbf0.js";import"./x-BL2uo48O.js";const y=[{id:"inicio",etiqueta:"Inicio del turno",cuando:"hoy 08:00",valor:"2026-11-12T08:00"},{id:"2h",etiqueta:"Hace 2 horas",cuando:"hoy 12:32",valor:"2026-11-12T12:32"},{id:"secuencia",etiqueta:"Inicio de la secuencia 7×7",cuando:"miér 11 nov 07:00",valor:"2026-11-11T07:00"}],R={title:"Organismos/Modo histórico",parameters:{docs:{description:{component:"Ver el mapa en un momento anterior. El Selector de momento se abre desde «Ver el mapa a otra hora» (Panel Historial); la banda y el borde inverso marcan que el mapa está en solo lectura. Figma: `Modo histórico` (1536:10)."}}}},t={render:()=>o.jsx(M,{momento:"jue 12 nov · 14:00",onVolver:i()})},n={name:"Selector de momento",render:()=>o.jsx(b,{atajos:y,defaultValor:"2026-11-12T14:00",min:"2026-11-11T07:00",max:"2026-11-12T14:32",onVer:i(),onCancelar:i()})},T=a=>`${new Date(a).toLocaleDateString("es-CL",{weekday:"short",day:"numeric",month:"short"}).replace(/\./g,"").replace(",","")} · ${a.slice(11,16)}`,s={name:"Flujo completo",parameters:{layout:"fullscreen"},render:()=>{const[a,r]=l.useState(!1),[e,c]=l.useState(null);return o.jsxs("div",{style:{height:560,position:"relative"},children:[o.jsx(S,{activo:!!e,banda:e&&o.jsx(M,{momento:T(e),onVolver:()=>c(null)}),children:o.jsx("div",{style:{height:"100%",background:"var(--color-background-canvas)",display:"grid",placeItems:"center",color:"var(--color-text-secundary)"},children:e?"Mapa · solo lectura":o.jsx(V,{variant:"secondary",onClick:()=>r(!0),children:"Ver el mapa a otra hora"})})}),a&&o.jsx("div",{style:{position:"absolute",top:80,left:"calc(50% - 160px)"},children:o.jsx(b,{atajos:y,defaultValor:"2026-11-12T14:00",min:"2026-11-11T07:00",max:"2026-11-12T14:32",onCancelar:()=>r(!1),onVer:g=>{c(g),r(!1)}})})]})}};var m,d,u;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => <BandaModoHistorico momento="jue 12 nov · 14:00" onVolver={fn()} />
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var p,v,f;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Selector de momento',
  render: () => <SelectorDeMomento atajos={atajos} defaultValor="2026-11-12T14:00" min="2026-11-11T07:00" max="2026-11-12T14:32" onVer={fn()} onCancelar={fn()} />
}`,...(f=(v=n.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var h,j,x;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Flujo completo',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => {
    const [abierto, setAbierto] = useState(false);
    const [momento, setMomento] = useState<string | null>(null);
    return <div style={{
      height: 560,
      position: 'relative'
    }}>
        <MarcoModoHistorico activo={!!momento} banda={momento && <BandaModoHistorico momento={formatear(momento)} onVolver={() => setMomento(null)} />}>
          <div style={{
          height: '100%',
          background: 'var(--color-background-canvas)',
          display: 'grid',
          placeItems: 'center',
          color: 'var(--color-text-secundary)'
        }}>
            {momento ? 'Mapa · solo lectura' : <Button variant="secondary" onClick={() => setAbierto(true)}>Ver el mapa a otra hora</Button>}
          </div>
        </MarcoModoHistorico>
        {abierto && <div style={{
        position: 'absolute',
        top: 80,
        left: 'calc(50% - 160px)'
      }}>
            <SelectorDeMomento atajos={atajos} defaultValor="2026-11-12T14:00" min="2026-11-11T07:00" max="2026-11-12T14:32" onCancelar={() => setAbierto(false)} onVer={v => {
          setMomento(v);
          setAbierto(false);
        }} />
          </div>}
      </div>;
  }
}`,...(x=(j=s.parameters)==null?void 0:j.docs)==null?void 0:x.source}}};const z=["Banda","Selector","Flujo"];export{t as Banda,s as Flujo,n as Selector,z as __namedExportsOrder,R as default};
