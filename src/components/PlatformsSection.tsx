/**
 * SEÇÃO DE PLATAFORMAS - DANIEL ALBUQUERQUE MACIEL
 * Componente que exibe as plataformas de jogos mais populares
 * 
 * Características:
 * - Grid responsivo com 2-6 colunas
 * - Cards interativos com hover effects
 * - CTA para consulta personalizada
 * - Layout mobile-first
 * - Animações escalonadas
 */

import { Gamepad2, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";

const PlatformsSection = () => {
  // Lista das principais plataformas de jogos
  const platforms = [
    "Free Fire", "Roblox", "Fortnite", "League of Legends", 
    "Valorant", "Call of Duty: Warzone", "Counter-Strike 2", 
    "Apex Legends", "World of Warcraft", "Dota 2", 
    "Overwatch 2", "Marvel Rivals"
  ];

  // Função para contato via WhatsApp
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá, gostaria de falar com o advogado");
    window.open(`https://wa.me/5515996946412?text=${message}`, "_blank");
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background min-h-screen flex items-center">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 w-full">
        {/* Cabeçalho da seção - Responsivo */}
        <AnimatedSection className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-foreground mb-3 sm:mb-4 md:mb-6 px-2 sm:px-0 leading-tight">
            Direito dos jogadores em plataformas globais
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed px-2 sm:px-4 md:px-0">
            No Brasil, todas as plataformas e jogos eletrônicos que operam para usuários nacionais estão sujeitas à legislação vigente, incluindo normas de proteção ao consumidor, direito digital e privacidade de dados.
          </p>
        </AnimatedSection>
        
        {/* Grid de plataformas - Responsivo 2-6 colunas */}
        <AnimatedSection animation="stagger" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-6 max-w-6xl mx-auto mb-6 sm:mb-8 md:mb-12">
          {platforms.map((platform, index) => (
            <Card key={index} className="bg-gradient-card border-border hover:border-secondary/30 transition-all duration-300 hover:shadow-lg group cursor-pointer">
              <CardContent className="p-3 sm:p-4 md:p-6 text-center">
                {/* Ícone do jogo */}
                <div className="mb-2 sm:mb-3 p-2 sm:p-3 bg-muted rounded-lg w-fit mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-secondary" />
                </div>
                {/* Nome da plataforma */}
                <p className="text-xs sm:text-sm md:text-base font-medium text-foreground group-hover:text-secondary transition-colors duration-300 leading-tight">
                  {platform}
                </p>
              </CardContent>
            </Card>
          ))}
        </AnimatedSection>
        
        {/* CTA para jogos não listados */}
        <AnimatedSection className="text-center px-2 sm:px-0" delay={200}>
          <Card className="bg-gradient-accent p-4 sm:p-6 md:p-8 max-w-2xl mx-auto border-0 shadow-glow">
            <p className="text-white text-sm sm:text-base md:text-lg font-medium mb-3 sm:mb-4">
              Não encontrou seu jogo?
            </p>
            
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleWhatsAppClick} 
              className="bg-white text-primary hover:bg-white/90 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base"
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              Consultar Meu Jogo
            </Button>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default PlatformsSection;