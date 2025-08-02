/**
 * FOOTER INSTITUCIONAL
 * 
 * Rodapé principal com informações completas do advogado
 * Inclui identidade profissional, áreas de atuação e contatos
 * 
 * Recursos:
 * - Layout responsivo em grid adaptativo
 * - Informações profissionais e credenciais OAB
 * - Links de contato otimizados para conversão
 * - Design institucional para transmitir confiança
 */

import { Phone, Mail, Shield, Lock, Award } from "lucide-react";
import lawyerPortrait from "@/assets/lawyer-portrait.jpg";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
          
          {/* Coluna 1: Identidade Profissional */}
          <div className="space-y-4 sm:space-y-6">
            {/* Perfil do advogado */}
            <div className="flex items-center gap-3 md:gap-4">
              <img 
                src="imagens/FotoDaniel.jpg"
                alt="Daniel Albuquerque Maciel - Advogado especialista em Direito Digital" 
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full object-cover border-2 border-secondary flex-shrink-0" 
              />
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-base sm:text-lg md:text-xl text-primary-foreground">
                  Daniel Albuquerque Maciel
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-primary-foreground/80">
                  Advogado – OAB/SP nº 472.341
                </p>
              </div>
            </div>
            
            {/* Descrição profissional */}
            <p className="text-xs sm:text-sm md:text-base text-primary-foreground/90 leading-relaxed">
              Especialista em Direito Digital. Defesa dos seus direitos em banimentos 
              e suspensões de contas online.
            </p>
            
            {/* Credenciais e certificações */}
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2 sm:gap-3">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-secondary flex-shrink-0" />
                <span className="text-xs sm:text-sm text-primary-foreground/90">Advogado Regular OAB/SP</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                <span className="text-xs sm:text-sm text-primary-foreground/90">Site Seguro SSL</span>
              </div>
            </div>
          </div>
          
          {/* Coluna 2: Áreas de Atuação */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="font-heading font-bold text-base sm:text-lg md:text-xl text-primary-foreground">
              Áreas de Atuação
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm md:text-base text-primary-foreground/90">
              <li className="flex items-start gap-2">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-secondary mt-0.5 sm:mt-1 flex-shrink-0" />
                <span className="leading-relaxed">Recuperação de contas banidas ou suspensas em jogos e plataformas digitais</span>
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-secondary mt-0.5 sm:mt-1 flex-shrink-0" />
                <span className="leading-relaxed">Defesa contra bloqueios indevidos e penalidades injustas</span>
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-secondary mt-0.5 sm:mt-1 flex-shrink-0" />
                <span className="leading-relaxed">Ressarcimento por prejuízos em bens virtuais (skins, itens, moedas, conteúdos pagos)</span>
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-secondary mt-0.5 sm:mt-1 flex-shrink-0" />
                <span className="leading-relaxed">Proteção dos direitos do consumidor digital e gamer</span>
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-secondary mt-0.5 sm:mt-1 flex-shrink-0" />
                <span className="leading-relaxed">Orientação sobre privacidade, proteção de dados e LGPD</span>
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-secondary mt-0.5 sm:mt-1 flex-shrink-0" />
                <span className="leading-relaxed">Indenização por danos morais e materiais no ambiente digital</span>
              </li>
            </ul>
          </div>
          
          {/* Coluna 3: Contato */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="font-heading font-bold text-base sm:text-lg md:text-xl text-primary-foreground">
              Contato
            </h3>
            <div className="space-y-3 sm:space-y-4">
              {/* WhatsApp */}
              <div className="flex items-start gap-2 sm:gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-secondary mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-primary-foreground/90">WhatsApp</p>
                  <a 
                    href="https://wa.me/5515996946412" 
                    className="text-xs sm:text-sm md:text-base text-secondary hover:text-secondary/80 transition-colors duration-300 font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Entrar em contato via WhatsApp"
                  >
                    (15) 99694-6412
                  </a>
                </div>
              </div>
              
              {/* E-mail */}
              <div className="flex items-start gap-2 sm:gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-secondary mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-primary-foreground/90">E-mail</p>
                  <a 
                    href="mailto:danielalbuquerquemaciel@oabsp.org.br" 
                    className="text-xs sm:text-sm md:text-base text-secondary hover:text-secondary/80 transition-colors duration-300 font-medium break-all"
                    aria-label="Enviar e-mail para o advogado"
                  >
                    danielalbuquerquemaciel@oabsp.org.br
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Rodapé Inferior - Disclaimers legais */}
      <div className="border-t border-primary-foreground/20">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6">
          <p className="text-center text-[10px] sm:text-xs md:text-sm text-primary-foreground/70 leading-relaxed max-w-4xl mx-auto">
            © 2025 Daniel Albuquerque Maciel – Advogado – OAB/SP nº 472.341. Todos os direitos reservados. 
            Nenhum resultado é garantido; cada caso é analisado de forma única, conforme suas particularidades.
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;