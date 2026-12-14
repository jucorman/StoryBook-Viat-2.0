import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as j}from"./index-G8LIXM5I.js";import{fn as d}from"./dist-DH-M5T-F.js";import{T as p,C as P}from"./Topbar-CRI1aSuI.js";import{M as z}from"./MenuLateral-_AUjmfmk.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Buscador-C07IhGTb.js";import"./FilaDeResultado-Dufz6E56.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./control.module-CrReD9Vi.js";import"./x-BL2uo48O.js";import"./createLucideIcon-My0-esmL.js";import"./search-BuOKgHIA.js";import"./chevron-down-BYD9qMRS.js";import"./check-XpKjX6Go.js";import"./Perfil-sLG6XxUb.js";import"./Toggle-BbcxQAjN.js";import"./users-BJ02-hla.js";import"./history-B3q1dbf0.js";const m=[{id:"todos",nombre:"Todos los sectores"},{id:"norte",nombre:"Norte"},{id:"sur",nombre:"Sur",nota:"Restringido"},{id:"s04",nombre:"Zona S04",nota:"En revisión"}],T=[{id:"p18",nombre:"Pala 18",estado:"operativo",calle:"Calle 12",sector:"Norte"},{id:"p12",nombre:"Pala 12",estado:"fuera-de-servicio",calle:"Calle 7",sector:"Norte"},{id:"d04",nombre:"Dumper 04",estado:"estacionado",calle:"Calle 5",sector:"Sur"},{id:"j12",nombre:"Jumbo Radial 12",estado:"operativo",calle:"Calle 14",sector:"Norte"}];function A(r){const[a,o]=j.useState("norte");return{sectores:m,valor:a,onCambiar:s=>{var t;(t=r.onCambiar)==null||t.call(r,s),o(s)},onMasOpciones:d()}}const W={title:"Organismos/Topbar",component:p,tags:["autodocs"],args:{iniciales:"JC",usuario:"Juan Cortés",actualizado:"14:32",onPerfil:d()},parameters:{layout:"fullscreen",docs:{description:{component:`
Barra superior de VIAT · Figma **Topbar** (604:2546). 64px de alto.

De izquierda a derecha:
1. **Marca**: logo Codelco, separador y nombre del producto.
2. **Chip Nivel**: sector visible en el mapa. Abre *Popover · Sectores* (↑↓, Inicio/Fin, Esc).
3. **Buscador** de equipos (560px).
4. **Actualizado HH:MM** en mono y **avatar** con las iniciales, que abre el perfil.

Chip Nivel aún está *pendiente* en Figma: su versión en código es provisoria.
        `}}},render:r=>{var o;const a=A({});return e.jsx(p,{...r,nivel:a,buscador:{equipos:T,sectorActual:(o=m.find(s=>s.id===a.valor))==null?void 0:o.nombre}})}},n={},i={name:"Solo marca y perfil",render:r=>e.jsx(p,{...r,actualizado:void 0})},l={name:"Chip Nivel · abierto",parameters:{layout:"padded"},render:()=>e.jsx("div",{style:{height:320},children:e.jsx(P,{sectores:m,valor:"norte",defaultAbierto:!0,onCambiar:d(),onMasOpciones:d()})})},c={name:"Con menú lateral",render:r=>{const a=A({}),[o,s]=j.useState("equipos");return e.jsxs("div",{style:{display:"grid",gridTemplateRows:"64px 1fr",height:560},children:[e.jsx(p,{...r,nivel:a,buscador:{equipos:T}}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"72px 1fr",minHeight:0},children:[e.jsx(z,{activo:o,onSeleccionar:t=>s(q=>q===t?null:t)}),e.jsx("div",{style:{background:"var(--color-background-canvas)",display:"grid",placeItems:"center"},className:"t-body-xs-regular",children:e.jsx("span",{style:{color:"var(--color-text-secundary)"},children:o?`Panel: ${o}`:"Mapa"})})]})]})}};var u,v,g;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(g=(v=n.parameters)==null?void 0:v.docs)==null?void 0:g.source}}};var b,f,y;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Solo marca y perfil',
  render: args => <Topbar {...args} actualizado={undefined} />
}`,...(y=(f=i.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var C,x,h;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Chip Nivel · abierto',
  parameters: {
    layout: 'padded'
  },
  render: () => <div style={{
    height: 320
  }}>
      <ChipNivel sectores={sectores} valor="norte" defaultAbierto onCambiar={fn()} onMasOpciones={fn()} />
    </div>
}`,...(h=(x=l.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var S,M,N;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Con menú lateral',
  render: args => {
    const nivel = NivelControlado({});
    const [activo, setActivo] = useState<string | null>('equipos');
    return <div style={{
      display: 'grid',
      gridTemplateRows: '64px 1fr',
      height: 560
    }}>
        <Topbar {...args} nivel={nivel} buscador={{
        equipos
      }} />
        <div style={{
        display: 'grid',
        gridTemplateColumns: '72px 1fr',
        minHeight: 0
      }}>
          <MenuLateral activo={activo} onSeleccionar={id => setActivo(a => a === id ? null : id)} />
          <div style={{
          background: 'var(--color-background-canvas)',
          display: 'grid',
          placeItems: 'center'
        }} className="t-body-xs-regular">
            <span style={{
            color: 'var(--color-text-secundary)'
          }}>{activo ? \`Panel: \${activo}\` : 'Mapa'}</span>
          </div>
        </div>
      </div>;
  }
}`,...(N=(M=c.parameters)==null?void 0:M.docs)==null?void 0:N.source}}};const X=["Default","Minima","SectoresAbiertos","ConMenuLateral"];export{c as ConMenuLateral,n as Default,i as Minima,l as SectoresAbiertos,X as __namedExportsOrder,W as default};
