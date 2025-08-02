import { MessageCircle, FileText, BookOpen, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
const HeroSection = () => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá, gostaria de falar com o advogado");
    window.open(`https://wa.me/5515996946412?text=${message}`, "_blank");
  };
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20 lg:pt-24 bg-gradient-hero">
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Specialist Badge - Mobile optimized */}
          <div className="inline-flex items-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 sm:px-4 md:px-6 py-2 md:py-3 mb-4 sm:mb-6 md:mb-8 max-w-[95%] sm:max-w-none">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-accent rounded-full animate-pulse flex-shrink-0"></div>
            <span className="text-white font-medium md:font-semibold text-xs sm:text-sm md:text-base lg:text-lg text-center leading-tight">
              Saiba como funcionam as regras das principais plataformas e o que fazer diante de um banimento
            </span>
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-secondary rounded-full animate-pulse flex-shrink-0" style={{ animationDelay: '0.5s' }}></div>
          </div>
          
          {/* Main Title - Responsive typography */}
          <h1 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl text-white mb-3 sm:mb-4 md:mb-6 animate-slide-up leading-tight px-2 sm:px-0">
            Teve sua conta de jogo{" "}
            <span className="text-secondary block sm:inline">suspensa ou banida</span>{" "}
            <span className="block sm:inline">sem motivo?</span>
          </h1>
          
          {/* Description - Mobile optimized */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-white/90 mb-5 sm:mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up px-2 sm:px-4 md:px-0">
            Conheça seus direitos no universo gamer. Saiba quais são os procedimentos e cuidados recomendados em casos de bloqueio, suspensão ou banimento de contas, de acordo com a legislação atualizada.
          </p>
          
          {/* CTA Button - Mobile friendly */}
          <Button 
            variant="whatsapp" 
            size="xl" 
            onClick={handleWhatsAppClick} 
            className="mb-6 sm:mb-8 md:mb-12 text-sm sm:text-base md:text-lg px-6 sm:px-8 py-3 sm:py-4 w-auto min-w-[160px] sm:min-w-[200px]"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
            Saiba Mais
          </Button>
          
          {/* Trust Indicators - Mobile stack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 max-w-5xl mx-auto px-2 sm:px-0">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-white/90 backdrop-blur-md rounded-lg p-3 sm:p-4 transition-all duration-300 bg-transparent border border-white/10 sm:border-transparent">
              <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-accent flex-shrink-0" />
              <span className="font-medium text-xs sm:text-sm md:text-base text-center sm:text-left leading-tight">
                Informações sobre procedimentos em casos de banimento em jogos online
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-white/90 backdrop-blur-md rounded-lg p-3 sm:p-4 transition-all duration-300 bg-transparent border border-white/10 sm:border-transparent">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-secondary flex-shrink-0" />
              <span className="font-medium text-xs sm:text-sm md:text-base text-center sm:text-left leading-tight">
                Conteúdo educativo sobre termos de uso e contratos de plataformas
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-white/90 backdrop-blur-md rounded-lg p-3 sm:p-4 transition-all duration-300 bg-transparent border border-white/10 sm:border-transparent sm:col-span-2 lg:col-span-1">
              <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-accent flex-shrink-0" />
              <span className="font-medium text-xs sm:text-sm md:text-base text-center sm:text-left leading-tight">
                Esclarecimento de dúvidas sobre direitos digitais
              </span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Elements - Mobile responsive */}
      <div className="absolute top-1/4 left-2 sm:left-4 md:left-10 w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-secondary rounded-full animate-float opacity-70" />
      <div className="absolute top-1/3 right-4 sm:right-8 md:right-16 w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6 bg-accent rounded-full animate-float opacity-60" style={{
      animationDelay: '1s'
    }} />
      <div className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 bg-secondary rounded-full animate-float opacity-50" style={{
      animationDelay: '2s'
    }} />
      <div className="absolute top-1/2 right-1/4 w-1 h-1 sm:w-1.5 sm:h-1.5 md:w-2 md:h-2 bg-accent rounded-full animate-float opacity-40 hidden sm:block" style={{
      animationDelay: '3s'
    }} />
    </section>;
};
export default HeroSection;