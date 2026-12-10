import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as i}from"./index-G8LIXM5I.js";import{fn as O}from"./dist-DH-M5T-F.js";import{r as De}from"./index-BaBTCQBq.js";import{B as M}from"./Button-CvyGxF7-.js";import{I as Ne}from"./IconButton-BpVPYJ-a.js";import{A as Pe}from"./Aviso-DkFw5sNE.js";import{X as ke}from"./x-BL2uo48O.js";import{T as ze}from"./trash-2-C9JaBY79.js";import{S as Le}from"./Select-BppR12X9.js";import{T as Re}from"./Textarea-DQx0M7-T.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-B6ujFmsw.js";import"./Icon-PX5xbyBP.js";import"./triangle-alert-Du4ufqSq.js";import"./createLucideIcon-My0-esmL.js";import"./Field-Cn0S9STa.js";import"./control.module-CrReD9Vi.js";const Fe="_capa_1d2t2_2",we="_aparecer_1d2t2_1",Ie="_modal_1d2t2_13",Be="_subir_1d2t2_1",Ve="_tamanoS_1d2t2_33",Oe="_tamanoM_1d2t2_34",$e="_tamanoL_1d2t2_35",He="_encabezado_1d2t2_38",We="_icono_1d2t2_47",Ke="_iconoDestructiva_1d2t2_58",Xe="_textos_1d2t2_63",Je="_titulo_1d2t2_72",Ue="_subtitulo_1d2t2_82",Ge="_cerrar_1d2t2_93",Qe="_cuerpo_1d2t2_96",Ye="_contenido_1d2t2_106",Ze="_mensaje_1d2t2_112",ea="_pie_1d2t2_117",o={capa:Fe,aparecer:we,modal:Ie,subir:Be,tamanoS:Ve,tamanoM:Oe,tamanoL:$e,encabezado:He,icono:We,iconoDestructiva:Ke,textos:Xe,titulo:Je,subtitulo:Ue,cerrar:Ge,cuerpo:Qe,contenido:Ye,mensaje:Ze,pie:ea},aa={formulario:"Confirmar",confirmacion:"Continuar",destructiva:"Eliminar"},$='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function d({abierto:a,tipo:r="formulario",tamano:t="S",titulo:m,subtitulo:s,icono:S,mostrarCerrar:xe=!0,textoPrincipal:he,textoSecundario:T="Cancelar",principalDeshabilitado:Ce=!1,enviando:u=!1,error:A,cerrarAlClicFondo:je,onPrincipal:_e,onCerrar:p,children:qe,enLinea:f=!1,className:Ee}){const D=i.useId(),N=i.useId(),P=i.useRef(null),k=i.useRef(null),z=i.useRef(null),L=i.useRef(p);L.current=p;const R=i.useRef(u);R.current=u;const c=r==="destructiva",F=S===void 0?c?e.jsx(ze,{size:24,strokeWidth:1.5,absoluteStrokeWidth:!0}):null:S,Me=je??!c;if(i.useEffect(()=>{if(!a||f)return;const l=document.activeElement,g=P.current;if(!g)return;((c?k.current:g.querySelector(`[data-modal-cuerpo] :is(${$})`)??z.current)??g).focus();const I=n=>{if(n.key==="Escape"){if(n.defaultPrevented)return;R.current||L.current();return}if(n.key!=="Tab")return;const b=Array.from(g.querySelectorAll($)).filter(Ae=>Ae.offsetParent!==null);if(b.length===0)return;const B=b[0],V=b[b.length-1];n.shiftKey&&document.activeElement===B?(n.preventDefault(),V.focus()):!n.shiftKey&&document.activeElement===V&&(n.preventDefault(),B.focus())};document.addEventListener("keydown",I);const Te=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{var n;document.removeEventListener("keydown",I),document.body.style.overflow=Te,(n=l==null?void 0:l.focus)==null||n.call(l)}},[a,f,c]),!a)return null;const w=e.jsxs("div",{ref:P,role:c?"alertdialog":"dialog","aria-modal":f?void 0:!0,"aria-labelledby":D,"aria-describedby":r!=="formulario"?N:void 0,tabIndex:-1,className:[o.modal,o[`tamano${t}`],Ee].filter(Boolean).join(" "),children:[e.jsxs("header",{className:o.encabezado,children:[F&&e.jsx("span",{className:[o.icono,c&&o.iconoDestructiva].filter(Boolean).join(" "),"aria-hidden":"true",children:F}),e.jsxs("div",{className:o.textos,children:[e.jsx("h2",{id:D,className:o.titulo,children:m}),s&&e.jsx("p",{className:o.subtitulo,children:s})]}),xe&&e.jsx(Ne,{icon:ke,label:"Cerrar",className:o.cerrar,onClick:p,disabled:u})]}),e.jsxs("div",{className:o.cuerpo,"data-modal-cuerpo":!0,children:[A&&e.jsx(Pe,{tipo:"error",children:A}),e.jsx("div",{id:N,className:r==="formulario"?o.contenido:o.mensaje,children:qe})]}),e.jsxs("footer",{className:o.pie,children:[T!==null&&e.jsx(M,{ref:k,variant:"tertiary",onClick:p,disabled:u,children:T}),e.jsx(M,{ref:z,variant:c?"danger":"primary",onClick:_e,loading:u,disabled:Ce,children:he??aa[r]})]})]});if(f)return w;const Se=l=>{l.target===l.currentTarget&&Me&&!u&&p()};return De.createPortal(e.jsx("div",{className:o.capa,onMouseDown:Se,children:w}),document.body)}d.__docgenInfo={description:"Diálogo modal de VIAT.\nFigma: `Modal` (1001:2201) y `Modal / Capa (fondo + modal)` (1002:70).",methods:[],displayName:"Modal",props:{abierto:{required:!0,tsType:{name:"boolean"},description:"Muestra u oculta el modal."},tipo:{required:!1,tsType:{name:"union",raw:"'formulario' | 'confirmacion' | 'destructiva'",elements:[{name:"literal",value:"'formulario'"},{name:"literal",value:"'confirmacion'"},{name:"literal",value:"'destructiva'"}]},description:"Formulario (cuerpo intercambiable) · Confirmación (mensaje) · Destructiva (ícono + botón Danger).",defaultValue:{value:"'formulario'",computed:!1}},tamano:{required:!1,tsType:{name:"union",raw:"'S' | 'M' | 'L'",elements:[{name:"literal",value:"'S'"},{name:"literal",value:"'M'"},{name:"literal",value:"'L'"}]},description:"S 400px · M 560px (tablas) · L 720px.",defaultValue:{value:"'S'",computed:!1}},titulo:{required:!0,tsType:{name:"string"},description:""},subtitulo:{required:!1,tsType:{name:"string"},description:"Contexto en una línea: equipo · calle · resultado."},icono:{required:!1,tsType:{name:"ReactNode"},description:"Ícono del encabezado. En Destructiva va un basurero por defecto; pasa `null` para quitarlo."},mostrarCerrar:{required:!1,tsType:{name:"boolean"},description:"Muestra la ✕ del encabezado.",defaultValue:{value:"true",computed:!1}},textoPrincipal:{required:!1,tsType:{name:"string"},description:"Texto del botón principal. Por defecto: Confirmar / Continuar / Eliminar según el tipo."},textoSecundario:{required:!1,tsType:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},description:"Texto del botón secundario. `null` lo oculta.",defaultValue:{value:"'Cancelar'",computed:!1}},principalDeshabilitado:{required:!1,tsType:{name:"boolean"},description:"Deshabilita el botón principal (p. ej. falta un campo obligatorio).",defaultValue:{value:"false",computed:!1}},enviando:{required:!1,tsType:{name:"boolean"},description:"Estado Enviando: spinner en el botón principal y el modal no se puede cerrar.",defaultValue:{value:"false",computed:!1}},error:{required:!1,tsType:{name:"ReactNode"},description:"Mensaje del Aviso de error, sobre el contenido."},cerrarAlClicFondo:{required:!1,tsType:{name:"boolean"},description:`Clic en el fondo = Cancelar. Por defecto solo en Formulario y Confirmación;
nunca en Destructiva.`},onPrincipal:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCerrar:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Cancelar, ✕, Esc o clic en el fondo."},children:{required:!1,tsType:{name:"ReactNode"},description:"Contenido del cuerpo: formulario, mensaje o tabla."},enLinea:{required:!1,tsType:{name:"boolean"},description:`Dibuja el modal en el flujo de la página, sin capa ni portal.
Solo para documentación y matrices.`,defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const ra=[{value:"rmunoz",label:"Rodrigo Muñoz"},{value:"cperez",label:"Carla Pérez"},{value:"jsoto",label:"Jorge Soto"}];function ve(){return e.jsxs(e.Fragment,{children:[e.jsx(Le,{label:"Operador",options:ra,placeholder:"Elige un operador"}),e.jsx(Re,{label:"Comentario",optional:!0,placeholder:"Ej.: reemplazo por turno extendido"})]})}function ye({disparador:a,...r}){const[t,m]=i.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(M,{variant:r.tipo==="destructiva"?"danger":"primary",onClick:()=>m(!0),children:a}),e.jsx(d,{...r,enLinea:!1,abierto:t,onCerrar:()=>{var s;(s=r.onCerrar)==null||s.call(r),m(!1)},onPrincipal:()=>{var s;(s=r.onPrincipal)==null||s.call(r),m(!1)}})]})}const _a={title:"Organismos/Modal",component:d,tags:["autodocs"],args:{abierto:!0,enLinea:!0,tipo:"formulario",tamano:"S",titulo:"Asignar operador",subtitulo:"Pala 18 · Calle 12 · Operativo",onCerrar:O(),onPrincipal:O()},argTypes:{tipo:{control:"inline-radio",options:["formulario","confirmacion","destructiva"]},tamano:{control:"inline-radio",options:["S","M","L"]},error:{control:"text"},children:{control:!1},icono:{control:!1}},parameters:{docs:{description:{component:`
Diálogo modal · Figma **Modal** (1001:2201) y **Modal / Capa (fondo + modal)** (1002:70).

**Tipos**
- **Formulario**: cuerpo intercambiable (p. ej. *Asignar operador*, *Crear evento*). Botón principal *Confirmar*.
- **Confirmación**: una o dos frases que dicen qué pasa y si se puede deshacer. Botón *Continuar*.
- **Destructiva**: ícono de basurero y botón *Danger*. El foco inicial va a **Cancelar**.

**Tamaños**: S 400px · M 560px (tablas, p. ej. historial de Acopio) · L 720px.

**Comportamiento**
- Alto máximo 80% de la ventana: al superarlo, el cuerpo hace scroll y el encabezado y el pie quedan fijos.
- Fondo \`color/overlay/scrim\`. Clic en el fondo = Cancelar solo en Formulario y Confirmación; **nunca** en Destructiva.
- **Esc** cierra, el foco queda atrapado dentro del modal y vuelve al botón que lo abrió.
- **Enviando**: spinner en el botón principal; no se puede cerrar hasta que termine.
- **Aviso de error** sobre el contenido cuando falla el envío.

En esta página los ejemplos se dibujan *en línea* (\`enLinea\`) para que se vean sin abrirlos. Las historias **Abrir · …** muestran el modal real con su capa.
        `}}},render:a=>e.jsx(d,{...a,children:a.tipo==="formulario"?e.jsx(ve,{}):"Pala 18 quedará fuera de servicio a tu nombre. Puedes revertirlo desde el historial."})},v={},y={name:"Confirmación",args:{tipo:"confirmacion",titulo:"Mover equipo",subtitulo:"Pala 18 · Calle 12 → Calle 14"},render:a=>e.jsx(d,{...a,children:"La Pala 18 pasará de la Calle 12 a la Calle 14. Después podrás elegir su estado."})},x={args:{tipo:"destructiva",tamano:"M",titulo:"Eliminar evento",subtitulo:"Bloqueo por trabajos · Calle 7"},render:a=>e.jsx(d,{...a,children:"El bloqueo se quitará del mapa y del turno. Esta acción no se puede deshacer."})},h={name:"Con aviso de error",args:{error:"No pudimos asignar el operador. Revisa tu conexión e inténtalo de nuevo."}},C={args:{enviando:!0}},j={name:"Contenido largo (scroll)",args:{tamano:"M",titulo:"Historial de acopio",subtitulo:"Acopio Calle 9 · PEX 3",textoPrincipal:"Cerrar",textoSecundario:null},parameters:{layout:"fullscreen"},decorators:[a=>e.jsx("div",{style:{height:520,display:"grid",placeItems:"center",padding:24},children:e.jsx("div",{style:{height:460,width:"100%",display:"flex",justifyContent:"center"},children:e.jsx(a,{})})})],render:a=>e.jsxs(d,{...a,className:"modal-alto-fijo",children:[e.jsx("style",{children:".modal-alto-fijo{max-height:100%}"}),e.jsx("ol",{style:{margin:0,paddingLeft:20,display:"grid",gap:12},children:Array.from({length:16},(r,t)=>e.jsxs("li",{className:"t-body-xs-regular",children:[e.jsx("span",{className:"t-mono-data",children:`${String(6+Math.floor(t/2)).padStart(2,"0")}:${t%2?"30":"05"}`})," · ",t%3===0?"−1":"+2"," baldadas · R. Muñoz"]},t))})]})},_={name:"Matriz · Tipo × Tamaño",parameters:{layout:"fullscreen",controls:{disable:!0}},render:a=>e.jsx("div",{style:{display:"grid",gap:32,padding:24,background:"var(--color-background-canvas)"},children:["S","M","L"].map(r=>e.jsx("div",{style:{display:"flex",gap:24,alignItems:"flex-start",flexWrap:"wrap"},children:["formulario","confirmacion","destructiva"].map(t=>e.jsx("div",{style:{width:r==="S"?400:r==="M"?560:720},children:e.jsx(d,{...a,tipo:t,tamano:r,titulo:"Título del modal",subtitulo:"Contexto: equipo · calle · resultado",children:t==="formulario"?e.jsx("div",{style:{minHeight:96,boxSizing:"border-box",display:"grid",placeItems:"center",padding:16,border:"1px dashed var(--color-icon-subtle)",borderRadius:8,background:"var(--color-background-canvas)",textAlign:"center"},className:"t-caption-regular",children:"Contenido del modal · formulario, confirmación o tabla"}):"Explica en una o dos frases qué pasa al confirmar."})},t))},r))})},q={name:"Abrir · Formulario",parameters:{docs:{disable:!0}},render:a=>e.jsx(ye,{...a,disparador:"Asignar operador",children:e.jsx(ve,{})})},E={name:"Abrir · Destructiva",args:{tipo:"destructiva",titulo:"Eliminar evento",subtitulo:"Bloqueo por trabajos · Calle 7"},parameters:{docs:{disable:!0}},render:a=>e.jsx(ye,{...a,disparador:"Eliminar evento",children:"El bloqueo se quitará del mapa y del turno. Esta acción no se puede deshacer."})};var H,W,K;v.parameters={...v.parameters,docs:{...(H=v.parameters)==null?void 0:H.docs,source:{originalSource:"{}",...(K=(W=v.parameters)==null?void 0:W.docs)==null?void 0:K.source}}};var X,J,U;y.parameters={...y.parameters,docs:{...(X=y.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Confirmación',
  args: {
    tipo: 'confirmacion',
    titulo: 'Mover equipo',
    subtitulo: 'Pala 18 · Calle 12 → Calle 14'
  },
  render: args => <Modal {...args}>La Pala 18 pasará de la Calle 12 a la Calle 14. Después podrás elegir su estado.</Modal>
}`,...(U=(J=y.parameters)==null?void 0:J.docs)==null?void 0:U.source}}};var G,Q,Y;x.parameters={...x.parameters,docs:{...(G=x.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    tipo: 'destructiva',
    tamano: 'M',
    titulo: 'Eliminar evento',
    subtitulo: 'Bloqueo por trabajos · Calle 7'
  },
  render: args => <Modal {...args}>El bloqueo se quitará del mapa y del turno. Esta acción no se puede deshacer.</Modal>
}`,...(Y=(Q=x.parameters)==null?void 0:Q.docs)==null?void 0:Y.source}}};var Z,ee,ae;h.parameters={...h.parameters,docs:{...(Z=h.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'Con aviso de error',
  args: {
    error: 'No pudimos asignar el operador. Revisa tu conexión e inténtalo de nuevo.'
  }
}`,...(ae=(ee=h.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var re,oe,te;C.parameters={...C.parameters,docs:{...(re=C.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    enviando: true
  }
}`,...(te=(oe=C.parameters)==null?void 0:oe.docs)==null?void 0:te.source}}};var ne,ie,se;j.parameters={...j.parameters,docs:{...(ne=j.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'Contenido largo (scroll)',
  args: {
    tamano: 'M',
    titulo: 'Historial de acopio',
    subtitulo: 'Acopio Calle 9 · PEX 3',
    textoPrincipal: 'Cerrar',
    textoSecundario: null
  },
  parameters: {
    layout: 'fullscreen'
  },
  decorators: [Story => <div style={{
    height: 520,
    display: 'grid',
    placeItems: 'center',
    padding: 24
  }}><div style={{
      height: 460,
      width: '100%',
      display: 'flex',
      justifyContent: 'center'
    }}><Story /></div></div>],
  render: args => <Modal {...args} className="modal-alto-fijo">
      <style>{'.modal-alto-fijo{max-height:100%}'}</style>
      <ol style={{
      margin: 0,
      paddingLeft: 20,
      display: 'grid',
      gap: 12
    }}>
        {Array.from({
        length: 16
      }, (_, i) => <li key={i} className="t-body-xs-regular">
            <span className="t-mono-data">{\`\${String(6 + Math.floor(i / 2)).padStart(2, '0')}:\${i % 2 ? '30' : '05'}\`}</span> · {i % 3 === 0 ? '−1' : '+2'} baldadas · R. Muñoz
          </li>)}
      </ol>
    </Modal>
}`,...(se=(ie=j.parameters)==null?void 0:ie.docs)==null?void 0:se.source}}};var le,de,ce;_.parameters={..._.parameters,docs:{...(le=_.parameters)==null?void 0:le.docs,source:{originalSource:`{
  name: 'Matriz · Tipo × Tamaño',
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: 'grid',
    gap: 32,
    padding: 24,
    background: 'var(--color-background-canvas)'
  }}>
      {(['S', 'M', 'L'] as const).map(tamano => <div key={tamano} style={{
      display: 'flex',
      gap: 24,
      alignItems: 'flex-start',
      flexWrap: 'wrap'
    }}>
          {(['formulario', 'confirmacion', 'destructiva'] as const).map(tipo => <div key={tipo} style={{
        width: tamano === 'S' ? 400 : tamano === 'M' ? 560 : 720
      }}>
              <Modal {...args} tipo={tipo} tamano={tamano} titulo="Título del modal" subtitulo="Contexto: equipo · calle · resultado">
                {tipo === 'formulario' ? <div style={{
            minHeight: 96,
            boxSizing: 'border-box',
            display: 'grid',
            placeItems: 'center',
            padding: 16,
            border: '1px dashed var(--color-icon-subtle)',
            borderRadius: 8,
            background: 'var(--color-background-canvas)',
            textAlign: 'center'
          }} className="t-caption-regular">
                    Contenido del modal · formulario, confirmación o tabla
                  </div> : 'Explica en una o dos frases qué pasa al confirmar.'}
              </Modal>
            </div>)}
        </div>)}
    </div>
}`,...(ce=(de=_.parameters)==null?void 0:de.docs)==null?void 0:ce.source}}};var ue,me,pe;q.parameters={...q.parameters,docs:{...(ue=q.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  name: 'Abrir · Formulario',
  parameters: {
    docs: {
      disable: true
    }
  },
  render: args => <ConDisparador {...args} disparador="Asignar operador">
      <AsignarOperador />
    </ConDisparador>
}`,...(pe=(me=q.parameters)==null?void 0:me.docs)==null?void 0:pe.source}}};var fe,ge,be;E.parameters={...E.parameters,docs:{...(fe=E.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  name: 'Abrir · Destructiva',
  args: {
    tipo: 'destructiva',
    titulo: 'Eliminar evento',
    subtitulo: 'Bloqueo por trabajos · Calle 7'
  },
  parameters: {
    docs: {
      disable: true
    }
  },
  render: args => <ConDisparador {...args} disparador="Eliminar evento">
      El bloqueo se quitará del mapa y del turno. Esta acción no se puede deshacer.
    </ConDisparador>
}`,...(be=(ge=E.parameters)==null?void 0:ge.docs)==null?void 0:be.source}}};const qa=["Formulario","Confirmacion","Destructiva","ConError","Enviando","ContenidoLargo","Matriz","AbrirFormulario","AbrirDestructiva"];export{E as AbrirDestructiva,q as AbrirFormulario,h as ConError,y as Confirmacion,j as ContenidoLargo,x as Destructiva,C as Enviando,v as Formulario,_ as Matriz,qa as __namedExportsOrder,_a as default};
