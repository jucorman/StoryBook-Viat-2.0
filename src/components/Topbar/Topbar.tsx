import type { ReactNode } from 'react';
import logo from '../../assets/marca/logo-codelco.svg';
import { Buscador, type BuscadorProps } from '../Buscador/Buscador';
import { ChipNivel, type ChipNivelProps } from './ChipNivel';
import { Perfil, type PerfilProps } from '../Perfil/Perfil';
import styles from './Topbar.module.css';

export interface TopbarProps {
  /** Nombre del producto junto al logo. */
  producto?: string;
  /** Chip Nivel (sector visible). Sin él, no se muestra. */
  nivel?: ChipNivelProps;
  /** Buscador de equipos. Sin él, no se muestra. */
  buscador?: BuscadorProps;
  /** Hora de la última actualización de datos, p. ej. «14:32». */
  actualizado?: string;
  /** Iniciales del usuario para el avatar. */
  iniciales: string;
  /** Nombre completo del usuario (nombre accesible del avatar). */
  usuario: string;
  /** Abre el menú de perfil (si no se usa `perfil`). */
  onPerfil?: () => void;
  /** Avatar con Menú de perfil. Si se entrega, reemplaza al avatar simple. */
  perfil?: PerfilProps;
  /** Contenido extra a la derecha, antes de la hora. */
  acciones?: ReactNode;
  className?: string;
}

/**
 * Barra superior de VIAT: marca, sector visible, buscador de equipos, hora de
 * actualización y acceso al perfil.
 * Figma: `Topbar` (604:2546).
 */
export function Topbar({
  producto = 'VIAT',
  nivel,
  buscador,
  actualizado,
  iniciales,
  usuario,
  onPerfil,
  perfil,
  acciones,
  className,
}: TopbarProps) {
  return (
    <header className={[styles.topbar, className].filter(Boolean).join(' ')}>
      <div className={styles.izquierda}>
        <div className={styles.marca}>
          <img src={logo} width={139} height={25} alt="Codelco" />
          <span className={styles.separador} aria-hidden="true" />
          <span className={styles.producto}>{producto}</span>
        </div>
        {nivel && <ChipNivel {...nivel} />}
        {buscador && (
          <div className={styles.buscador} role="search">
            <Buscador {...buscador} />
          </div>
        )}
      </div>

      <div className={styles.derecha}>
        {acciones}
        {actualizado && (
          <span className={styles.actualizado} aria-live="polite">
            Actualizado <time>{actualizado}</time>
          </span>
        )}
        {perfil ? (
          <Perfil {...perfil} />
        ) : (
        <button type="button" className={styles.avatar} onClick={onPerfil} aria-label={`Perfil de ${usuario}`} title={usuario}>
          {iniciales}
        </button>
        )}
      </div>
    </header>
  );
}
