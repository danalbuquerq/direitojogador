/**
 * SEÇÃO DE SITUAÇÕES - DANIEL ALBUQUERQUE MACIEL
 * Componente que apresenta situações comuns enfrentadas por jogadores
 * 
 * Características:
 * - Design responsivo mobile-first
 * - Cards com altura uniforme
 * - Animações escalonadas de entrada
 * - Layout grid adaptativo
 * - Iconografia informativa
 */

import { Shield, DollarSign, Bug } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AnimatedSection from "@/components/AnimatedSection";

const SituationsSection = () => {
  // Array com as situações mais comuns
  const situations = [
    {
      icon: Shield,
      title: "Banimento ou Suspensão Indevida",
      description: "Ocorre quando uma conta é bloqueada sem justificativa clara, sem análise individualizada ou sem oportunidade de apresentar defesa. É importante saber que o jogador pode buscar esclarecimentos, apresentar recurso ou contestar a medida junto à plataforma.",
      color: "text-destructive"
    },
    {
      icon: DollarSign,
      title: "Prejuízos Financeiros",
      description: "Perda de itens digitais, moedas, skins ou outros bens adquiridos pode gerar prejuízo ao jogador, especialmente em bloqueios considerados indevidos. O usuário tem direito de pleitear informações, solicitar ressarcimento ou contestar cobranças injustas.",
      color: "text-accent"
    },
    {
      icon: Bug,
      title: "Fraudes e Bugs",
      description: "Falhas técnicas, bugs ou fraudes podem prejudicar a experiência do jogador, causar punições indevidas ou perdas financeiras. Nessas situações, é essencial conhecer os canais de suporte, os direitos do consumidor digital e como reunir provas para defesa.",
      color: "text-secondary"
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background min-h-screen flex items-center">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 w-full">
        {/* Cabeçalho da seção - Responsivo */}
        <AnimatedSection className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-foreground mb-3 sm:mb-4 md:mb-6 px-2 sm:px-0 leading-tight">
            Problemas frequentes nas plataformas de jogos
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-2 sm:px-4 md:px-0">
            Conheça os principais desafios enfrentados por jogadores e como buscar soluções.
          </p>
        </AnimatedSection>
        
        {/* Grid de situações - Layout responsivo */}
        <AnimatedSection animation="stagger" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 max-w-6xl mx-auto">
          {situations.map((situation, index) => (
            <Card key={index} className="bg-gradient-card border-border hover:border-primary/20 transition-all duration-300 hover:shadow-lg group h-full">
              {/* Header centralizado */}
              <CardHeader className="text-center pb-3 sm:pb-4">
                <div className="mx-auto mb-3 sm:mb-4 p-3 sm:p-4 bg-muted rounded-full w-fit group-hover:scale-110 transition-transform duration-300">
                  <situation.icon className={`w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 ${situation.color}`} />
                </div>
                <CardTitle className="text-base sm:text-lg md:text-xl font-heading text-foreground px-2 sm:px-0">
                  {situation.title}
                </CardTitle>
              </CardHeader>
              
              {/* Conteúdo do card */}
              <CardContent className="px-3 sm:px-6 pb-4 sm:pb-6">
                <p className="text-sm sm:text-base md:text-base text-muted-foreground text-center leading-relaxed">
                  {situation.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default SituationsSection;