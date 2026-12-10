import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{fn as x}from"./dist-DH-M5T-F.js";import{B as y}from"./Buscador-C07IhGTb.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./FilaDeResultado-Dufz6E56.js";import"./IndicadorDeEstado-HMrtxePD.js";import"./control.module-CrReD9Vi.js";import"./x-BL2uo48O.js";import"./createLucideIcon-My0-esmL.js";import"./search-BuOKgHIA.js";const s=[{id:"p18",nombre:"Pala 18",estado:"operativo",calle:"Calle 12",sector:"Norte"},{id:"p12",nombre:"Pala 12",estado:"fuera-de-servicio",calle:"Calle 7",sector:"Norte"},{id:"p15",nombre:"Pala 15",estado:"estacionado",calle:"Calle 3",sector:"Sur"},{id:"p10",nombre:"Pala 10",estado:"sin-posicionar"},{id:"d04",nombre:"Dumper 04",estado:"estacionado",calle:"Calle 5",sector:"Sur"},{id:"d11",nombre:"Dumper 11",estado:"operativo",calle:"Calle 9",sector:"Norte"},{id:"j12",nombre:"Jumbo Radial 12",estado:"operativo",calle:"Calle 14",sector:"Norte"}],Q={title:"Organismos/Buscador",component:y,tags:["autodocs"],args:{equipos:s,sectorActual:"Norte",recientes:[s[0],s[4]],onSelect:x()},decorators:[v=>t.jsx("div",{style:{width:380,minHeight:300},children:t.jsx(v,{})})],parameters:{docs:{description:{component:`
Buscador de equipos del Topbar · Figma **Buscador** (795:210). Usa *Text Input_buscador* y *Fila de resultado*.

**Flujo**
1. **Reposo**: placeholder y lupa.
2. **Foco vacío**: búsquedas recientes.
3. **Escribiendo**: coincidencias agrupadas por el sector del Chip Nivel (\`sectorActual\`), primero las del sector y luego «En otros sectores». Máximo ~8 visibles. Cada palabra buscada se marca en negrita (*pa 1* → **Pa**la **1**8).
4. **Sin resultados**: mensaje accionable con lo que se buscó.
5. **Equipo elegido**: el campo muestra el equipo y una ✕ para limpiar; \`onSelect\` centra el mapa y abre la ficha.

**Teclado**: ↑↓ recorrer · Enter ir al equipo · Esc cerrar (un segundo Esc limpia). Patrón ARIA *combobox* con *listbox* agrupado.
        `}}}},e={},a={name:"Foco vacío (recientes)",args:{defaultOpen:!0}},o={args:{defaultQuery:"pa 1",defaultOpen:!0}},r={name:"Sin resultados",args:{defaultQuery:"pala 81",defaultOpen:!0}};var c,i,n;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};var l,d,p;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Foco vacío (recientes)',
  args: {
    defaultOpen: true
  }
}`,...(p=(d=a.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var u,m,b;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    defaultQuery: 'pa 1',
    defaultOpen: true
  }
}`,...(b=(m=o.parameters)==null?void 0:m.docs)==null?void 0:b.source}}};var g,f,S;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Sin resultados',
  args: {
    defaultQuery: 'pala 81',
    defaultOpen: true
  }
}`,...(S=(f=r.parameters)==null?void 0:f.docs)==null?void 0:S.source}}};const T=["Reposo","FocoVacio","Escribiendo","SinResultados"];export{o as Escribiendo,a as FocoVacio,e as Reposo,r as SinResultados,T as __namedExportsOrder,Q as default};
