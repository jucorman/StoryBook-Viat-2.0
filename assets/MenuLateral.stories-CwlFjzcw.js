import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{r as j}from"./index-G8LIXM5I.js";import{fn as A}from"./dist-DH-M5T-F.js";import{M as f,i as x,R as I}from"./MenuLateral-_AUjmfmk.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./history-B3q1dbf0.js";import"./createLucideIcon-My0-esmL.js";const F={title:"Organismos/Menú lateral",component:f,tags:["autodocs"],args:{activo:"equipos",onSeleccionar:A()},argTypes:{activo:{control:"select",options:[null,...x.map(e=>e.id)]},items:{control:!1}},decorators:[e=>o.jsx("div",{style:{height:540},children:o.jsx(e,{})})],parameters:{docs:{description:{component:`
Rail de navegación de 72px · Figma **menu lateral** (790:2719) con **WF/Rail Item** (600:18).

- Cada ítem abre su panel: **Equipos** (posicionar), **Eventos** (activos, nuevo evento y mantención de línea), **Turno**, **Resumen** e **Historial**.
- Decisión 26-oct-2026 (wireframe 04A): **sin botón Acción (+)**; las acciones del turno viven en el rail, a un clic.
- Estados del ítem: Default, Hover, Focus (anillo de 2px), Activo (fondo naranja suave, barra lateral y texto naranja) y Activo + Hover.
- El ítem activo se anuncia con \`aria-current="page"\`.
- Íconos: *equipo*, *edit_road*, *repeat* y *dashboard* son glifos propios del DS; Historial usa Lucide *history*.
        `}}}},r={},t={render:e=>{const[n,i]=j.useState("equipos");return o.jsx(f,{...e,activo:n,onSeleccionar:a=>{var c;(c=e.onSeleccionar)==null||c.call(e,a),i(h=>h===a?null:a)}})},parameters:{docs:{description:{story:"Clic en el ítem activo cierra su panel (ningún ítem activo)."}}}},s={name:"Matriz · Rail Item",parameters:{controls:{disable:!0}},decorators:[e=>o.jsx("div",{style:{height:"auto"},children:o.jsx(e,{})})],render:()=>{const{label:e,icono:n}=x[0],i=[{nombre:"Default",props:{}},{nombre:"Hover",props:{"data-state":"hover"}},{nombre:"Focus",props:{"data-state":"focus"}},{nombre:"Activo",props:{activo:!0}},{nombre:"Activo + Hover",props:{activo:!0,"data-state":"hover"}},{nombre:"Disabled",props:{disabled:!0}}];return o.jsx("div",{style:{display:"flex",gap:24,flexWrap:"wrap"},children:i.map(a=>o.jsxs("div",{style:{display:"grid",gap:8,justifyItems:"center"},children:[o.jsx("div",{style:{background:"var(--color-background-surface)"},children:o.jsx(I,{label:e,icono:n,...a.props})}),o.jsx("span",{className:"t-caption-regular",style:{color:"var(--color-text-secundary)"},children:a.nombre})]},a.nombre))})}};var l,p,d;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(d=(p=r.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var m,u,v;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => {
    const [activo, setActivo] = useState<string | null>('equipos');
    return <MenuLateral {...args} activo={activo} onSeleccionar={id => {
      args.onSeleccionar?.(id);
      setActivo(a => a === id ? null : id);
    }} />;
  },
  parameters: {
    docs: {
      description: {
        story: 'Clic en el ítem activo cierra su panel (ningún ítem activo).'
      }
    }
  }
}`,...(v=(u=t.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};var b,y,g;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Matriz · Rail Item',
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <div style={{
    height: 'auto'
  }}><Story /></div>],
  render: () => {
    const {
      label,
      icono
    } = itemsMenuVIAT[0];
    const estados = [{
      nombre: 'Default',
      props: {}
    }, {
      nombre: 'Hover',
      props: {
        'data-state': 'hover' as const
      }
    }, {
      nombre: 'Focus',
      props: {
        'data-state': 'focus' as const
      }
    }, {
      nombre: 'Activo',
      props: {
        activo: true
      }
    }, {
      nombre: 'Activo + Hover',
      props: {
        activo: true,
        'data-state': 'hover' as const
      }
    }, {
      nombre: 'Disabled',
      props: {
        disabled: true
      }
    }];
    return <div style={{
      display: 'flex',
      gap: 24,
      flexWrap: 'wrap'
    }}>
        {estados.map(e => <div key={e.nombre} style={{
        display: 'grid',
        gap: 8,
        justifyItems: 'center'
      }}>
            <div style={{
          background: 'var(--color-background-surface)'
        }}>
              <RailItem label={label} icono={icono} {...e.props} />
            </div>
            <span className="t-caption-regular" style={{
          color: 'var(--color-text-secundary)'
        }}>{e.nombre}</span>
          </div>)}
      </div>;
  }
}`,...(g=(y=s.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};const z=["Default","Interactivo","MatrizRailItem"];export{r as Default,t as Interactivo,s as MatrizRailItem,z as __namedExportsOrder,F as default};
