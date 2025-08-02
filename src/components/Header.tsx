import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import lawyerPortrait from "@/assets/lawyer-portrait.jpg";

const Header = () => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá, gostaria de falar com o advogado");
     window.open(`https://wa.me/5515996946412?text=${message}`, "_blank");    

 
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-card">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 py-2 md:py-3">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo and Info Section - Mobile optimized */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 min-w-0 flex-1">
           <img
           src="/imagens/FotoDaniel.jpg"
           alt="Daniel Albuquerque Maciel"
           className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-primary flex-shrink-0"
            />

            <div className="min-w-0 flex-1">
              <h1 className="font-heading font-bold text-base sm:text-lg md:text-xl text-foreground truncate">
                Daniel Albuquerque Maciel
              </h1>
              <p className="text-[13px] sm:text-sm md:text-base text-muted-foreground hidden xs:block sm:block truncate">
                Advogado especialista em Direito Digital – OAB/SP nº 472.341
              </p>
            </div>
          </div>
          
          {/* CTA Button - Mobile responsive */}
          <Button 
            variant="whatsapp" 
            size="lg"
            onClick={handleWhatsAppClick}
            className="font-semibold text-xs sm:text-sm md:text-base px-2 sm:px-3 md:px-4 py-2 flex-shrink-0 min-w-[80px] sm:min-w-[100px] md:min-w-auto"
          >
            <Phone className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
            <span className="hidden md:inline">Falar com Advogado</span>
            <span className="hidden sm:inline md:hidden">Contato</span>
            <span className="sm:hidden">Chat</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;