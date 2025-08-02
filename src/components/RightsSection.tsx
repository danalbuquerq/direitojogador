/**
 * SEÇÃO DE DIREITOS - DANIEL ALBUQUERQUE MACIEL
 * Componente que exibe os direitos dos jogadores de forma visual e educativa
 * 
 * Características:
 * - Design responsivo mobile-first
 * - Animações de entrada escalonadas
 * - Cards informativos com hover effects
 * - Layout grid adaptativo
 * - Iconografia significativa
 */

import { Eye, RotateCcw, DollarSign, Key } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AnimatedSection from "@/components/AnimatedSection";

const RightsSection = () => {
  // Array com os direitos fundamentais dos jogadores
  const rights = [
    {
      icon: Eye,
      title: "Transparência",
      description: "Você tem direito a receber informações claras, objetivas e completas sobre os motivos do bloqueio ou suspensão da conta. A ausência de justificativa viola a boa-fé contratual e o dever de informação previsto no Código de Defesa do Consumidor.",
      color: "text-primary"
    },
    {
      icon: RotateCcw,
      title: "Revisão",
      description: "É seu direito contestar decisões automatizadas e solicitar uma análise humana individualizada do seu caso, conforme previsto na Lei Geral de Proteção de Dados (LGPD).",
      color: "text-secondary"
    },
    {
      icon: DollarSign,
      title: "Indenização",
      description: "Quando comprovado que o bloqueio foi indevido ou abusivo, o consumidor pode buscar a reparação por danos morais e materiais, especialmente em casos de prejuízo financeiro.",
      color: "text-accent"
    },
    {
      icon: Key,
      title: "Acesso",
      description: "Se não houve violação contratual ou conduta ilícita, o jogador tem direito à restituição integral do acesso à conta.",
      color: "text-warning"
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-muted/30 min-h-screen flex items-center">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 w-full">
        {/* Cabeçalho da seção - Responsivo */}
        <AnimatedSection className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-foreground mb-3 sm:mb-4 md:mb-6 px-2 sm:px-0 leading-tight">
            Conheça seus direitos como jogador
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-2 sm:px-4 md:px-0">
            Conheça as garantias que protegem você no ambiente digital
          </p>
        </AnimatedSection>
        
        {/* Grid de direitos - Layout responsivo */}
        <AnimatedSection animation="stagger" className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-10 max-w-6xl mx-auto">
          {rights.map((right, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/20 transition-all duration-300 hover:shadow-lg group">
              {/* Header do card - Layout flexível */}
              <CardHeader className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 pb-3 sm:pb-4">
                <div className="p-2 sm:p-3 bg-muted rounded-lg group-hover:scale-110 transition-transform duration-300 self-center sm:self-start">
                  <right.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${right.color}`} />
                </div>
                <CardTitle className="text-base sm:text-lg md:text-xl font-heading text-foreground flex-1 text-center sm:text-left">
                  {right.title}
                </CardTitle>
              </CardHeader>
              
              {/* Conteúdo do card */}
              <CardContent className="pt-0 px-3 sm:px-6 pb-4 sm:pb-6">
                <p className="text-sm sm:text-base md:text-base text-muted-foreground leading-relaxed text-justify sm:text-left">
                  {right.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default RightsSection;