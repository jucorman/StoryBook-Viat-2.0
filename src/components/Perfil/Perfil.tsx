import { forwardRef, useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { ALargeSmall, ChevronDown, LogOut, Map as MapIcon, Moon, UserCog, Users } from 'lucide-react';
import { Toggle } from '../Toggle/Toggle';
import styles from './Perfil.module.css';

export type PerfilUsuario = 'lectura' | 'supervisor' | 'coordinador' | 'administrador';
export type TamanoTexto = 'normal' | 'grande' | 'muy-grande';

const nombrePerfil: Record<PerfilUsuario, string> = {
  lectura: 'Lectura',
  supervisor: 'Supervisor',
  coordinador: 'Coordinador',
  administrador: 'Administrador',
};

/** Escala de la interfaz para cada tamaño del texto. */
export const escalaTexto: Record<TamanoTexto, number> = { normal: 1, grande: 1.125, 'muy-grande': 1.25 };

/* ------------------------------------------------------------------ */
/* Avatar (disparador)                                                  */
/* ------------------------------------------------------------------ */

export interface AvatarPerfilProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  nombre: string;
  iniciales: string;
  perfil: PerfilUsuario;
  /** Con nombre: avatar + nombre + perfil + flecha (recomendado). Avatar: solo el círculo. */
  tipo?: 'avatar' | 'con-nombre';
  /** Menú desplegado (flecha hacia arriba). */
  abierto?: boolean;
  /** Fuerza un estado visual (solo para matrices de documentación). */
  'data-state'?: 'hover' | 'focus';
}

/**
 * Disparador del Menú de perfil. Muestra quién tiene la sesión abierta
 * (hay cuentas compartidas de sala).
 * Figma: `Avatar` (803:164).
 */
export const AvatarPerfil = forwardRef<HTMLButtonElement, AvatarPerfilProps>(function AvatarPerfil(
  { nombre, iniciales, perfil, tipo = 'con-nombre', abierto = false, className, type = 'button', ...rest },
  ref,
) {
  const conNombre = tipo === 'con-nombre';
  return (
    <button
      ref={ref}
      type={type}
      aria-haspopup="menu"
      aria-expanded={abierto}
      aria-label={conNombre ? undefined : `Perfil de ${nombre}, ${nombrePerfil[perfil]}`}
      title={conNombre ? undefined : nombre}
      className={[styles.avatarBoton, conNombre ? styles.conNombre : styles.soloAvatar, abierto && styles.abierto, className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <span className={styles.circulo} aria-hidden={conNombre || undefined}>
        {iniciales}
      </span>
      {conNombre && (
        <>
          <span className={styles.textos}>
            <span className={styles.nombre}>{nombre}</span>
            <span className={styles.perfil}>{nombrePerfil[perfil]}</span>
          </span>
          <ChevronDown size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" className={styles.flecha} />
        </>
      )}
    </button>
  );
});

/* ------------------------------------------------------------------ */
/* Menú de perfil                                                       */
/* ------------------------------------------------------------------ */

export interface ItemGestion {
  id: string;
  label: string;
  icono: ReactNode;
}

const icono = (I: typeof Users) => <I size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />;

/** Ítems de Gestión según el perfil (Manual slides 5, 38 y 44). */
export function itemsGestionPorPerfil(perfil: PerfilUsuario): ItemGestion[] {
  if (perfil === 'coordinador') return [{ id: 'operadores', label: 'Gestión de operadores', icono: icono(UserCog) }];
  if (perfil === 'administrador')
    return [
      { id: 'usuarios', label: 'Usuarios y perfiles', icono: icono(Users) },
      { id: 'mapa', label: 'Mapa', icono: icono(MapIcon) },
    ];
  return [];
}

export interface MenuDePerfilProps {
  nombre: string;
  perfil: PerfilUsuario;
  /** Ítems de la sección Gestión. Por defecto, los que corresponden al perfil. */
  itemsGestion?: ItemGestion[];
  modoOscuro?: boolean;
  onModoOscuro?: (activo: boolean) => void;
  tamanoTexto?: TamanoTexto;
  onTamanoTexto?: (tamano: TamanoTexto) => void;
  onGestion?: (id: string) => void;
  onCerrarSesion?: () => void;
  id?: string;
  className?: string;
}

/**
 * Menú que se abre desde el Avatar. Muestra solo lo que el perfil puede usar;
 * Cerrar sesión va siempre al final, separado.
 * Figma: `Menú de perfil` (803:237).
 */
export function MenuDePerfil({
  nombre,
  perfil,
  itemsGestion,
  modoOscuro = false,
  onModoOscuro,
  tamanoTexto = 'normal',
  onTamanoTexto,
  onGestion,
  onCerrarSesion,
  id,
  className,
}: MenuDePerfilProps) {
  const gestion = itemsGestion ?? itemsGestionPorPerfil(perfil);
  const oscuroId = useId();
  const tamanoId = useId();
  const tamanos: { valor: TamanoTexto; label: string }[] = [
    { valor: 'normal', label: 'Normal' },
    { valor: 'grande', label: 'Grande' },
    { valor: 'muy-grande', label: 'Muy grande' },
  ];

  return (
    <div id={id} role="menu" aria-label={`Menú de ${nombre}`} className={[styles.menu, className].filter(Boolean).join(' ')}>
      <div className={styles.encabezado}>
        <span className={styles.nombre}>{nombre}</span>
        <span className={styles.etiquetaRol}>{nombrePerfil[perfil]}</span>
      </div>

      {gestion.length > 0 && (
        <>
          <div className={styles.divisor} role="separator" />
          <div role="group" aria-labelledby={`${oscuroId}-g`}>
            <p id={`${oscuroId}-g`} className={styles.seccion}>Gestión</p>
            {gestion.map((item) => (
              <button key={item.id} type="button" role="menuitem" className={styles.item} onClick={() => onGestion?.(item.id)}>
                {item.icono}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </>
      )}

      <div className={styles.divisor} role="separator" />
      <div role="group" aria-labelledby={`${oscuroId}-p`}>
        <p id={`${oscuroId}-p`} className={styles.seccion}>Preferencias</p>
        <div className={styles.fila}>
          {icono(Moon)}
          <span id={oscuroId} className={styles.filaLabel}>Modo oscuro</span>
          <Toggle role="menuitemcheckbox" checked={modoOscuro} onChange={onModoOscuro} aria-labelledby={oscuroId} />
        </div>
        <div className={styles.tamano}>
          <div className={styles.fila} style={{ padding: 0 }}>
            {icono(ALargeSmall)}
            <span id={tamanoId} className={styles.filaLabel}>Tamaño del texto</span>
          </div>
          <div role="radiogroup" aria-labelledby={tamanoId} className={styles.selector}>
            {tamanos.map((t, i) => {
              const sel = t.valor === tamanoTexto;
              return (
                <button
                  key={t.valor}
                  type="button"
                  role="menuitemradio"
                  aria-checked={sel}
                  className={[styles.opcion, sel && styles.opcionSel].filter(Boolean).join(' ')}
                  onClick={() => onTamanoTexto?.(t.valor)}
                >
                  <span className={styles.muestra} style={{ fontSize: [14, 16, 18][i] }} aria-hidden="true">
                    A
                  </span>
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className={styles.divisor} role="separator" />
      <button type="button" role="menuitem" className={[styles.item, styles.salir].join(' ')} onClick={onCerrarSesion}>
        {icono(LogOut)}
        <span>Cerrar sesión</span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Perfil (avatar + menú)                                               */
/* ------------------------------------------------------------------ */

export interface PerfilProps extends Omit<MenuDePerfilProps, 'id' | 'className'> {
  iniciales: string;
  tipo?: AvatarPerfilProps['tipo'];
  defaultAbierto?: boolean;
  className?: string;
}

/**
 * Avatar + Menú de perfil, con apertura, cierre por Esc o clic fuera
 * y navegación con flechas.
 */
export function Perfil({ iniciales, tipo = 'con-nombre', defaultAbierto = false, className, ...menu }: PerfilProps) {
  const [abierto, setAbierto] = useState(defaultAbierto);
  const raizRef = useRef<HTMLDivElement>(null);
  const botonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const items = () =>
    Array.from(raizRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? []);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => {
      if (!raizRef.current?.contains(e.target as Node)) setAbierto(false);
    };
    document.addEventListener('pointerdown', fuera);
    return () => document.removeEventListener('pointerdown', fuera);
  }, [abierto]);

  const abrir = () => {
    setAbierto(true);
    requestAnimationFrame(() => items()[0]?.focus());
  };

  const cerrar = () => {
    setAbierto(false);
    botonRef.current?.focus();
  };

  return (
    <div
      ref={raizRef}
      className={[styles.raiz, className].filter(Boolean).join(' ')}
      onKeyDown={(e) => {
        if (!abierto) return;
        const lista = items();
        const i = lista.indexOf(document.activeElement as HTMLElement);
        if (e.key === 'Escape') { e.preventDefault(); cerrar(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); lista[(i + 1) % lista.length]?.focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); lista[(i - 1 + lista.length) % lista.length]?.focus(); }
        else if (e.key === 'Home') { e.preventDefault(); lista[0]?.focus(); }
        else if (e.key === 'End') { e.preventDefault(); lista[lista.length - 1]?.focus(); }
        else if (e.key === 'Tab') setAbierto(false);
      }}
    >
      <AvatarPerfil
        ref={botonRef}
        nombre={menu.nombre}
        iniciales={iniciales}
        perfil={menu.perfil}
        tipo={tipo}
        abierto={abierto}
        aria-controls={abierto ? menuId : undefined}
        onClick={() => (abierto ? setAbierto(false) : abrir())}
        onKeyDown={(e) => {
          if (!abierto && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
            e.preventDefault();
            abrir();
          }
        }}
      />
      {abierto && (
        <MenuDePerfil
          {...menu}
          id={menuId}
          className={styles.flotante}
          onGestion={(id) => { menu.onGestion?.(id); cerrar(); }}
          onCerrarSesion={() => { menu.onCerrarSesion?.(); cerrar(); }}
        />
      )}
    </div>
  );
}
