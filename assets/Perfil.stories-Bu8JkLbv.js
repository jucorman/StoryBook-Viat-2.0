import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as u}from"./index-G8LIXM5I.js";import{fn as n}from"./dist-DH-M5T-F.js";import{P as f,A as F,M as N}from"./Perfil-sLG6XxUb.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Toggle-BbcxQAjN.js";import"./chevron-down-BYD9qMRS.js";import"./createLucideIcon-My0-esmL.js";import"./users-BJ02-hla.js";const L={title:"Organismos/Perfil",component:f,tags:["autodocs"],args:{nombre:"Juan Cortés",iniciales:"JC",perfil:"coordinador",tipo:"con-nombre",onGestion:n(),onCerrarSesion:n(),onModoOscuro:n(),onTamanoTexto:n()},argTypes:{perfil:{control:"inline-radio",options:["lectura","supervisor","coordinador","administrador"]},tipo:{control:"inline-radio",options:["con-nombre","avatar"]},tamanoTexto:{control:"inline-radio",options:["normal","grande","muy-grande"]}},decorators:[r=>e.jsx("div",{style:{minHeight:460,display:"flex",justifyContent:"flex-end"},children:e.jsx(r,{})})],parameters:{docs:{description:{component:`
Avatar + Menú de perfil · Figma **Avatar** (803:164) y **Menú de perfil** (803:237).

**Avatar**
- *Con nombre* (recomendado en el Topbar, monitores de 32"): avatar, nombre, perfil y flecha. Sirve para saber quién tiene la sesión abierta, porque hay cuentas compartidas de sala.
- *Avatar*: solo el círculo, para espacios estrechos.
- Estados: Default, Hover, Focus y Abierto (flecha hacia arriba).

**Menú de perfil**
- Encabezado con el nombre y la etiqueta del perfil (neutra; no usa colores de estado).
- Muestra solo lo que el perfil puede usar (Manual slides 5, 38 y 44): **Coordinador** suma *Gestión de operadores*; **Administrador** suma *Usuarios y perfiles* y *Mapa*.
- **Modo oscuro** y **Tamaño del texto** (Normal 100% · Grande 112,5% · Muy grande 125%; escala toda la interfaz y se recuerda por usuario).
- **Cerrar sesión** siempre al final, separado.
- Teclado: ↑↓ recorren el menú, Inicio/Fin, Esc cierra y devuelve el foco al avatar.
        `}}},render:r=>{const[s,a]=u.useState(!1),[E,D]=u.useState("normal");return e.jsx(f,{...r,modoOscuro:s,onModoOscuro:o=>{var t;(t=r.onModoOscuro)==null||t.call(r,o),a(o)},tamanoTexto:E,onTamanoTexto:o=>{var t;(t=r.onTamanoTexto)==null||t.call(r,o),D(o)}})}},i={name:"Con nombre"},d={name:"Solo avatar",args:{tipo:"avatar"}},p={args:{defaultAbierto:!0}},l={args:{perfil:"administrador",defaultAbierto:!0}},m={name:"Matriz · Avatar",parameters:{controls:{disable:!0}},decorators:[r=>e.jsx("div",{style:{minHeight:0},children:e.jsx(r,{})})],render:()=>{const r=[{nombre:"Default",props:{}},{nombre:"Hover",props:{"data-state":"hover"}},{nombre:"Focus",props:{"data-state":"focus"}},{nombre:"Abierto",props:{abierto:!0}}];return e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 200px)",gap:24,alignItems:"center"},children:["avatar","con-nombre"].map(s=>r.map(a=>e.jsxs("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[e.jsx(F,{nombre:"Juan Cortés",iniciales:"JC",perfil:"coordinador",tipo:s,...a.props}),e.jsx("span",{className:"t-caption-regular",style:{color:"var(--color-text-secundary)"},children:a.nombre})]},s+a.nombre)))})}},c={name:"Matriz · Menú por perfil",parameters:{controls:{disable:!0}},decorators:[r=>e.jsx("div",{style:{minHeight:0},children:e.jsx(r,{})})],render:()=>e.jsx("div",{style:{display:"flex",gap:24,alignItems:"flex-start",flexWrap:"wrap"},children:["supervisor","coordinador","administrador"].map(r=>e.jsx(N,{nombre:"Juan Cortés",perfil:r},r))})};var v,b,y;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Con nombre'
}`,...(y=(b=i.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};var x,g,M;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Solo avatar',
  args: {
    tipo: 'avatar'
  }
}`,...(M=(g=d.parameters)==null?void 0:g.docs)==null?void 0:M.source}}};var A,h,C;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    defaultAbierto: true
  }
}`,...(C=(h=p.parameters)==null?void 0:h.docs)==null?void 0:C.source}}};var j,S,T;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    perfil: 'administrador',
    defaultAbierto: true
  }
}`,...(T=(S=l.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};var z,H,J;m.parameters={...m.parameters,docs:{...(z=m.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Matriz · Avatar',
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <div style={{
    minHeight: 0
  }}><Story /></div>],
  render: () => {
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
      nombre: 'Abierto',
      props: {
        abierto: true
      }
    }];
    return <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 200px)',
      gap: 24,
      alignItems: 'center'
    }}>
        {(['avatar', 'con-nombre'] as const).map(tipo => estados.map(e => <div key={tipo + e.nombre} style={{
        display: 'grid',
        gap: 8,
        justifyItems: 'start'
      }}>
              <AvatarPerfil nombre="Juan Cortés" iniciales="JC" perfil="coordinador" tipo={tipo} {...e.props} />
              <span className="t-caption-regular" style={{
          color: 'var(--color-text-secundary)'
        }}>{e.nombre}</span>
            </div>))}
      </div>;
  }
}`,...(J=(H=m.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};var I,O,P;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Matriz · Menú por perfil',
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <div style={{
    minHeight: 0
  }}><Story /></div>],
  render: () => <div style={{
    display: 'flex',
    gap: 24,
    alignItems: 'flex-start',
    flexWrap: 'wrap'
  }}>
      {(['supervisor', 'coordinador', 'administrador'] as const).map(perfil => <MenuDePerfil key={perfil} nombre="Juan Cortés" perfil={perfil} />)}
    </div>
}`,...(P=(O=c.parameters)==null?void 0:O.docs)==null?void 0:P.source}}};const Q=["ConNombre","SoloAvatar","Abierto","Administrador","MatrizAvatar","MatrizMenu"];export{p as Abierto,l as Administrador,i as ConNombre,m as MatrizAvatar,c as MatrizMenu,d as SoloAvatar,Q as __namedExportsOrder,L as default};
