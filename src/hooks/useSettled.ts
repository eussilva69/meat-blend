import { useEffect, useRef, useState } from 'react';

/**
 * Texto para leitor de tela que só muda `delay` ms depois da última alteração, para não
 * anunciar cada tecla. Começa vazio: nada é anunciado ao carregar a página.
 */
export function useSettled(text: string, delay = 700): string {
  const [settled, setSettled] = useState('');
  const initial = useRef(text);
  useEffect(() => {
    if (text === initial.current) return;
    const timer = window.setTimeout(() => {
      initial.current = '';
      setSettled(text);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, delay]);
  return settled;
}
