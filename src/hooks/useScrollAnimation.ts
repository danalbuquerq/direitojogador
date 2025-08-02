/**
 * HOOK DE ANIMAÇÃO DE SCROLL
 * 
 * Hook personalizado que detecta quando um elemento entra na viewport
 * e ativa animações baseadas em scroll usando Intersection Observer API
 * 
 * @param threshold - Porcentagem do elemento que deve estar visível (0.1 = 10%)
 * @returns ref - Referência para anexar ao elemento DOM
 * @returns isVisible - Estado booleano indicando se o elemento está visível
 */

import { useEffect, useRef, useState } from 'react';

export const useScrollAnimation = (threshold = 0.1) => {
  // Estado para controlar visibilidade do elemento
  const [isVisible, setIsVisible] = useState(false);
  
  // Referência para o elemento DOM
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Cria observer para detectar quando elemento entra na viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Atualiza estado de visibilidade baseado na interseção
        setIsVisible(entry.isIntersecting);
      },
      { threshold } // Define quanto do elemento deve estar visível
    );

    // Inicia observação do elemento
    if (ref.current) {
      observer.observe(ref.current);
    }

    // Cleanup: para observação quando componente é desmontado
    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  return { ref, isVisible };
};