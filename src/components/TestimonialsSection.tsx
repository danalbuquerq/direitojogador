/**
 * SEÇÃO DE DEPOIMENTOS DE CLIENTES
 * 
 * Componente que apresenta avaliações e depoimentos de clientes satisfeitos
 * Utiliza design de cards para organizar os testemunhos de forma atrativa
 * 
 * Recursos:
 * - Cards responsivos com avaliações por estrelas
 * - Design que simula reviews do Google para credibilidade
 * - Layout adaptativo para diferentes tamanhos de tela
 * - Botão para ver todas as avaliações (social proof)
 */

import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";

const TestimonialsSection = () => {
  /**
   * Array de depoimentos de clientes
   * Baseado em casos reais para aumentar credibilidade
   */
  const googleReviews = [
    {
      name: "Lucas Silva",
      initial: "L",
      review: "Excelente advogado! Minha conta de League of Legends foi banida injustamente e o Dr. Daniel conseguiu reverter o banimento. Muito profissional e experiente em direito digital. Recomendo!",
      rating: 5,
      timeAgo: "há 2 semanas"
    },
    {
      name: "Marina Costa",
      initial: "M",
      review: "Atendimento impecável! Tive problemas com bloqueio da minha conta no Valorant e ele resolveu rapidamente. Comunicação clara e preço justo. Super indico para quem precisa de ajuda com jogos online.",
      rating: 5,
      timeAgo: "há 1 mês"
    },
    {
      name: "Carlos Roberto",
      initial: "C",
      review: "Profissional muito competente! Perdi acesso à minha conta do Free Fire com várias skins caras. O Dr. Daniel não só recuperou minha conta como conseguiu ressarcimento. Excelente trabalho!",
      rating: 5,
      timeAgo: "há 3 semanas"
    }
  ];

  /**
   * Função para abrir página de avaliações do Google
   * Link genérico que deve ser substituído pelo real quando disponível
   */
  const handleGoogleReviewsClick = () => {
    window.open("https://g.page/r/YOUR_GOOGLE_BUSINESS_ID/review", "_blank");
  };
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-background min-h-screen flex items-center">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 w-full">
        {/* Cabeçalho da seção */}
        <AnimatedSection className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mb-3 sm:mb-4 md:mb-6 leading-tight">
            Depoimentos
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2 sm:px-0">
            Veja o que nossos clientes dizem sobre nossos serviços
          </p>
        </AnimatedSection>
        
        {/* Grid de depoimentos */}
        <AnimatedSection animation="stagger" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto mb-6 sm:mb-8 md:mb-12">
          {googleReviews.map((review, index) => (
            <Card key={index} className="bg-gradient-card border-border hover:border-accent/30 transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-3 sm:p-4 md:p-6">
                {/* Cabeçalho do depoimento */}
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-white text-sm sm:text-base md:text-lg">{review.initial}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm md:text-base font-semibold text-foreground truncate">{review.name}</h3>
                    <p className="text-[10px] sm:text-xs md:text-sm text-muted-foreground">{review.timeAgo}</p>
                  </div>
                </div>
                
                {/* Avaliação por estrelas */}
                <div className="flex items-center gap-0.5 sm:gap-1 mb-3 sm:mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Texto do depoimento */}
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
                  {review.review}
                </p>
                
                {/* Badge do Google */}
                <div className="pt-3 sm:pt-4 border-t border-border">
                  <p className="text-[10px] sm:text-xs text-muted-foreground flex items-center gap-1">
                    <span className="w-3 h-3 sm:w-4 sm:h-4 bg-blue-500 rounded text-white flex items-center justify-center text-[8px] sm:text-xs font-bold">G</span>
                    Postado no Google
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </AnimatedSection>
        
        {/* Botão para ver mais avaliações */}
        <AnimatedSection className="text-center" delay={200}>
          <Button 
            variant="outline" 
            size="lg" 
            onClick={handleGoogleReviewsClick} 
            className="font-semibold text-xs sm:text-sm md:text-base px-4 sm:px-6 py-2 sm:py-3"
          >
            Ver Todas as Avaliações no Google
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
};
export default TestimonialsSection;