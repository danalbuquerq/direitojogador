/**
 * COMPONENTE DE SEÇÃO ANIMADA
 * 
 * Wrapper que adiciona animações de entrada baseadas em scroll
 * Suporta diferentes tipos de animação e delay personalizado
 */

import { ReactNode } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

// Interface para definir propriedades do componente
interface AnimatedSectionProps {
  children: ReactNode; // Conteúdo a ser animado
  className?: string; // Classes CSS adicionais
  animation?: 'fade-up' | 'fade-left' | 'fade-right' | 'stagger'; // Tipo de animação
  delay?: number; // Delay em milissegundos
}

/**
 * Componente que aplica animações de scroll aos elementos filhos
 * 
 * @param children - Elementos filhos a serem animados
 * @param className - Classes CSS opcionais
 * @param animation - Tipo de animação (fade-up, fade-left, fade-right, stagger)
 * @param delay - Delay da animação em milissegundos
 */
const AnimatedSection = ({ 
  children, 
  className = '', 
  animation = 'fade-up',
  delay = 0 
}: AnimatedSectionProps) => {
  // Hook para detectar visibilidade do elemento
  const { ref, isVisible } = useScrollAnimation(0.1);

  /**
   * Determina a classe CSS baseada no tipo de animação
   * @returns String com classes CSS para animação
   */
  const getAnimationClass = () => {
    switch (animation) {
      case 'fade-left':
        return `scroll-reveal-left ${isVisible ? 'animate' : ''}`;
      case 'fade-right':
        return `scroll-reveal-right ${isVisible ? 'animate' : ''}`;
      case 'stagger':
        return `stagger-children ${isVisible ? 'animate' : ''}`;
      default:
        return `scroll-reveal ${isVisible ? 'animate' : ''}`;
    }
  };

  return (
    <div 
      ref={ref}
      className={`${getAnimationClass()} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;