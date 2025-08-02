/**
 * SEÇÃO CALL-TO-ACTION FINAL
 * 
 * Componente de conversão principal que incentiva o contato
 * Posicionado estrategicamente antes do footer para capturar leads
 * 
 * Recursos:
 * - Design responsivo mobile-first
 * - Botão de WhatsApp otimizado para conversão
 * - Animações flutuantes para engajamento visual
 * - Gradiente de fundo para continuidade visual
 */

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";

const CTASection = () => {
  /**
   * Função para abrir WhatsApp com mensagem pré-definida
   * Otimizada para conversão e rastreamento
   */
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá, gostaria de falar com o advogado");
    window.open(`https://wa.me/5515996946412?text=${message}`, "_blank");
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-hero relative overflow-hidden">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 text-center relative z-10">
        <AnimatedSection className="max-w-4xl mx-auto">
          {/* Título principal - Responsivo */}
          <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white mb-4 sm:mb-6 leading-tight">
            Defenda seus direitos hoje mesmo
          </h2>
          
          {/* Subtítulo - Mobile otimizado */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
            Análise inicial sem compromisso. Cada caso é avaliado individualmente por advogado especializado.
          </p>
          
          {/* Botão CTA principal - Touch-friendly */}
          <Button 
            variant="whatsapp" 
            size="xl" 
            onClick={handleWhatsAppClick} 
            className="mb-6 sm:mb-8 bg-white text-primary hover:bg-white/90 text-sm sm:text-base md:text-lg px-6 sm:px-8 py-3 sm:py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
            Atendimento via WhatsApp
          </Button>
        </AnimatedSection>
      </div>
      
      {/* Elementos flutuantes decorativos - Responsivos */}
      <div className="absolute top-6 sm:top-10 left-4 sm:left-10 w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-secondary rounded-full animate-float opacity-60" />
      <div 
        className="absolute top-10 sm:top-20 right-8 sm:right-20 w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6 bg-accent rounded-full animate-float opacity-50" 
        style={{ animationDelay: '1s' }} 
      />
      <div 
        className="absolute bottom-10 sm:bottom-20 left-1/4 w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 bg-secondary rounded-full animate-float opacity-40" 
        style={{ animationDelay: '2s' }} 
      />
    </section>
  );
};
export default CTASection;