import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatsAppFloat = () => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá, gostaria de falar com o advogado");
    window.open(`https://wa.me/5515996946412?text=${message}`, "_blank");
  };

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 animate-float">
      <Button 
        variant="whatsapp" 
        size="lg"
        onClick={handleWhatsAppClick}
        className="rounded-full w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 shadow-lg hover:shadow-glow transition-all duration-300"
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
      </Button>
    </div>
  );
};

export default WhatsAppFloat;