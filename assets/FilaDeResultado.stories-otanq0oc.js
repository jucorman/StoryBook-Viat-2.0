import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{F as m}from"./FilaDeResultado-Dufz6E56.js";import{S as u}from"./StateGrid-CmXFTgR4.js";import"./index-yBjzXJbu.js";import"./IndicadorDeEstado-HMrtxePD.js";const t={Operativo:{id:"1",nombre:"Pala 18",estado:"operativo",calle:"Calle 12",sector:"Norte"},Estacionado:{id:"2",nombre:"Pala 15",estado:"estacionado",calle:"Calle 3",sector:"Sur"},"Fuera de servicio":{id:"3",nombre:"Pala 12",estado:"fuera-de-servicio",calle:"Calle 7",sector:"Norte"},"Sin posicionar":{id:"4",nombre:"Pala 10",estado:"sin-posicionar"}},S={title:"Moléculas/Fila de resultado",component:m,tags:["autodocs"],args:{equipo:t.Operativo,consulta:"pa 1"},parameters:{docs:{description:{component:`
Fila del Buscador · Figma **Fila de resultado** (794:278).

Indicador de estado (color + símbolo, WCAG 1.4.1) + nombre con la coincidencia en negrita + calle y estado + sector.

- **Hover**: mouse · **Activo**: resaltado por teclado (↑↓), con borde de foco.
- **Sin posicionar**: equipo agregado sin calle; borde punteado y «No está en el mapa».
        `}}}},a={decorators:[o=>e.jsx("div",{role:"listbox","aria-label":"Ejemplo",style:{width:400},children:e.jsx(o,{})})]},r={parameters:{controls:{disable:!0}},decorators:[o=>e.jsx("div",{role:"listbox","aria-label":"Matriz",children:e.jsx(o,{})})],render:()=>e.jsx(u,{columns:["Default","Hover","Activo"],rows:Object.keys(t),render:(o,s)=>e.jsx("div",{style:{width:320},children:e.jsx(m,{equipo:t[o],consulta:"pa 1",activo:s==="Activo","data-state":s==="Hover"?"hover":void 0})})})};var i,l,d;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  decorators: [Story => <div role="listbox" aria-label="Ejemplo" style={{
    width: 400
  }}><Story /></div>]
}`,...(d=(l=a.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};var c,n,p;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <div role="listbox" aria-label="Matriz"><Story /></div>],
  render: () => <StateGrid columns={['Default', 'Hover', 'Activo']} rows={Object.keys(ejemplos)} render={(row, col) => <div style={{
    width: 320
  }}>
          <FilaDeResultado equipo={ejemplos[row]} consulta="pa 1" activo={col === 'Activo'} data-state={col === 'Hover' ? 'hover' : undefined} />
        </div>} />
}`,...(p=(n=r.parameters)==null?void 0:n.docs)==null?void 0:p.source}}};const f=["Default","Matriz"];export{a as Default,r as Matriz,f as __namedExportsOrder,S as default};
