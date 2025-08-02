/**
 * SEÇÃO DE PERGUNTAS FREQUENTES (FAQ)
 * 
 * Componente que apresenta dúvidas comuns dos jogadores sobre direitos digitais
 * Utiliza accordion para organização do conteúdo e melhor UX
 * 
 * Recursos:
 * - Accordion responsivo com animações suaves
 * - Conteúdo educativo sobre direitos do consumidor digital
 * - Design otimizado para leitura em mobile
 * - Estrutura SEO-friendly com marcação semântica
 */

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import AnimatedSection from "@/components/AnimatedSection";

const FAQSection = () => {
  /**
   * Array de perguntas e respostas frequentes
   * Conteúdo baseado em casos reais e legislação brasileira
   */
  const faqs = [
    {
      question: "Fui banido por uso de hack, mas nunca usei nada. Quais meus direitos?",
      answer: "Jogadores têm o direito de solicitar informações claras e detalhadas sobre o motivo do bloqueio. A legislação brasileira protege o consumidor digital e, em muitos casos, é possível contestar penalidades aplicadas de forma automática ou sem justificativa adequada. Cada situação, porém, deve ser analisada individualmente por um profissional."
    },
    {
      question: "Perdi dinheiro no jogo, tenho direito a receber indenização?",
      answer: "O Código de Defesa do Consumidor e outras normas de proteção digital garantem direitos ao usuário que sofreu prejuízo em bens virtuais adquiridos de boa-fé. Dependendo do caso, pode ser possível buscar reparação financeira. A avaliação de um advogado é fundamental para definir as melhores alternativas."
    },
    {
      question: "Quanto tempo leva para desbloquear a conta?",
      answer: "O prazo varia de acordo com o caso, a plataforma e a complexidade do processo. Algumas situações podem ser solucionadas rapidamente, mas cada processo depende de análise detalhada e documentação adequada."
    },
    {
      question: "O que preciso para começar?",
      answer: "O recomendado é reunir provas, como e-mails, prints e notificações, e buscar orientação jurídica. O advogado analisará o caso e indicará os caminhos legais mais adequados."
    },
    {
      question: "Esses casos realmente têm solução?",
      answer: "A legislação brasileira prevê proteção ao consumidor digital e muitos casos já tiveram decisões favoráveis. Contudo, cada situação é única, e o resultado depende dos fatos, das provas e da análise jurídica individualizada."
    }
  ];
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-muted/30 min-h-screen flex items-center">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 w-full">
        {/* Cabeçalho da seção */}
        <AnimatedSection className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mb-3 sm:mb-4 md:mb-6 leading-tight">
            Perguntas frequentes dos jogadores
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
            Dúvidas comuns de jogadores sobre bloqueio, banimento, indenização e proteção jurídica
          </p>
        </AnimatedSection>
        
        {/* Container das perguntas */}
        <div className="max-w-4xl mx-auto">
          <AnimatedSection animation="stagger">
            <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`} 
                  className="bg-card border border-border rounded-lg px-3 sm:px-4 md:px-6 shadow-card hover:shadow-lg transition-all duration-300"
                >
                  <AccordionTrigger className="text-left text-sm sm:text-base md:text-lg font-medium text-foreground hover:text-primary py-3 sm:py-4 md:py-6 leading-tight">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed pb-3 sm:pb-4 md:pb-6 pr-2 sm:pr-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AnimatedSection>
          
          {/* Nota de disclamer */}
          <AnimatedSection className="text-center mt-6 sm:mt-8 md:mt-12" delay={300}>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground italic max-w-2xl mx-auto px-4 sm:px-0 leading-relaxed">
              <strong>Nota de observação:</strong> Você quer saber mais sobre o assunto? Procure sempre um advogado especialista.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
export default FAQSection;