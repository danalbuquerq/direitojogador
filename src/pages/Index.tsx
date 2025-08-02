/**
 * PÁGINA PRINCIPAL - DANIEL ALBUQUERQUE MACIEL
 * Landing page para advogado especialista em desbloqueio de contas de jogos
 * 
 * Estrutura da página:
 * 1. Header - Cabeçalho fixo com informações do advogado e botão de contato
 * 2. HeroSection - Seção principal com título e call-to-action
 * 3. RightsSection - Seção sobre direitos dos gamers
 * 4. SituationsSection - Situações comuns de banimento
 * 5. PlatformsSection - Plataformas de jogos atendidas
 * 6. FAQSection - Perguntas frequentes
 * 7. TestimonialsSection - Depoimentos de clientes
 * 8. Footer - Rodapé com informações de contato
 * 9. WhatsAppFloat - Botão flutuante do WhatsApp
 */

// Importação dos componentes principais
import Head from "next/head";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SituationsSection from "@/components/SituationsSection";
import RightsSection from "@/components/RightsSection";
import PlatformsSection from "@/components/PlatformsSection";
import FAQSection from "@/components/FAQSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

/**
 * Componente principal da página inicial
 * Renderiza todas as seções da landing page em ordem sequencial
 * Utiliza design responsivo e animações de scroll
 */
const Index = () => {
  return (
    <>
      <Head>
        <title>Gamer Rights Restored - Daniel Albuquerque Maciel</title>
        <meta name="description" content="Advogado especialista em desbloqueio de contas de jogos e direitos dos gamers." />
        <meta property="og:title" content="Gamer Rights Restored - Daniel Albuquerque Maciel" />
        <meta property="og:description" content="Advogado especialista em desbloqueio de contas de jogos e direitos dos gamers." />
        <meta property="og:image" content="/imagens/FotoDaniel.jpg" />
        <meta property="og:type" content="website" />
      </Head>
      <div className="min-h-screen bg-background">
        {/* Cabeçalho fixo */}
        <Header />
        
        {/* Seção principal - Hero */}
        <HeroSection />
        
        {/* Seção de direitos */}
        <RightsSection />
        
        {/* Situações de banimento */}
        <SituationsSection />
        
        {/* Plataformas atendidas */}
        <PlatformsSection />
        
        {/* Perguntas frequentes */}
        <FAQSection />
        
        {/* Depoimentos */}
        <TestimonialsSection />
        
        {/* Rodapé */}
        <Footer />
        
        {/* Botão flutuante WhatsApp */}
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Index;
