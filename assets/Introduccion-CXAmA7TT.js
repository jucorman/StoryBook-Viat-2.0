import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{useMDXComponents as i}from"./react-h3OAy68V.js";import{M as r}from"./index-C9d4aCFw.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-DaqzDopo.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function s(o){const n={code:"code",em:"em",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...i(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Introducción"}),`
`,e.jsx(n.h1,{id:"viat--design-system",children:"VIAT — Design System"}),`
`,e.jsxs(n.p,{children:["Tokens, estilos y componentes core del ",e.jsx(n.strong,{children:"Visualizador Integral de Actividades en Terreno"}),` (Codelco).
Implementación en React + TypeScript del archivo de Figma `,e.jsx(n.em,{children:"Codelco — Design System"})," (v1.0)."]}),`
`,e.jsx(n.h2,{id:"cómo-está-organizado",children:"Cómo está organizado"}),`
`,e.jsxs(n.p,{children:[`| Sección | Contenido |
| --- | --- |
| `,e.jsx(n.strong,{children:"Foundations"}),` | Color (primitivos y semánticos Light/Dark), tipografía, espaciado, radios, elevación, motion e íconos. |
| `,e.jsx(n.strong,{children:"Átomos"}),` | Button, Icon Button, Badge, Toggle, Checkbox, Tooltip y Enlace. |
| Moléculas `,e.jsx(n.em,{children:"(próxima fase)"}),` | Text Input, Textarea, Date Time Picker, Stepper, Tabs, Paginación, Popovers… |
| Organismos `,e.jsx(n.em,{children:"(próxima fase)"})," | Modal, Select, Menú lateral, Topbar, Paneles. |"]}),`
`,e.jsx(n.h2,{id:"reglas-base",children:"Reglas base"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Los componentes ",e.jsx(n.strong,{children:"siempre usan tokens semánticos"})," (",e.jsx(n.code,{children:"--color-*"}),", ",e.jsx(n.code,{children:"--button-*"}),"), nunca primitivos (",e.jsx(n.code,{children:"--neutral-*"}),", ",e.jsx(n.code,{children:"--brand-*"}),")."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Tema"}),": cambia entre Light y Dark con el botón ",e.jsx(n.em,{children:"Tema"})," de la barra superior. En código, usa ",e.jsx(n.code,{children:'data-theme="dark"'})," en ",e.jsx(n.code,{children:"<html>"})," o en cualquier contenedor."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Accesibilidad"}),": texto ≥ 12px, contraste WCAG AA, foco visible con ",e.jsx(n.code,{children:"--color-focus-ring"})," y áreas de clic ≥ 24px."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Íconos"}),": Lucide con trazo de 1.5 constante y color por ",e.jsx(n.code,{children:"--color-icon-*"}),"."]}),`
`]}),`
`,e.jsx(n.h2,{id:"uso",children:"Uso"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { Button, Badge } from 'viat-design-system';

<Button variant="primary">Guardar turno</Button>
<Badge status="operativo" />
`})}),`
`,e.jsx(n.h2,{id:"actualizar-los-tokens-desde-figma",children:"Actualizar los tokens desde Figma"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:["Exporta las variables de Figma a ",e.jsx(n.code,{children:"tokens/figma-variables.txt"})," (mismo formato)."]}),`
`,e.jsxs(n.li,{children:["Ejecuta ",e.jsx(n.code,{children:"npm run tokens"}),": se regeneran ",e.jsx(n.code,{children:"src/tokens/tokens.css"})," y ",e.jsx(n.code,{children:"tokens.json"}),"."]}),`
`]})]})}function g(o={}){const{wrapper:n}={...i(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(s,{...o})}):s(o)}export{g as default};
