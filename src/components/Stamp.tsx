import { useId } from 'react';
import { Ox } from './Ox';

/**
 * Selo da marca: o boi no centro e a assinatura do guia visual em volta, como carimbo de carne.
 * Decorativo, no máximo um por tela. Não é selo de inspeção: não escreva SIF, "inspecionado" etc.
 */
export function Stamp({ className = '' }: { className?: string }) {
  const id = useId();
  return (
    <span className={`stamp ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" focusable="false">
        <path id={id} d="M100 171a71 71 0 1 1 .01 0" fill="none" />
        <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" strokeWidth="3" />
        <text fill="currentColor">
          <textPath href={`#${id}`} textLength="440" lengthAdjust="spacing">
            exclusiva / rigorosa / segura /
          </textPath>
        </text>
      </svg>
      <Ox className="stamp__ox" />
    </span>
  );
}
