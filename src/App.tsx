/**
 * APLICAÇÃO PRINCIPAL - DANIEL ALBUQUERQUE MACIEL
 * 
 * App raiz que configura os provedores globais e roteamento
 * 
 * Recursos configurados:
 * - React Query para gerenciamento de estado assíncrono
 * - Sistema de toast para notificações
 * - Tooltips globais
 * - Roteamento SPA com React Router
 * 
 * Tecnologias:
 * - React 18 + TypeScript
 * - Tailwind CSS para estilização
 * - Shadcn/ui para componentes
 * - Vite para build e desenvolvimento
 */

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Configuração do cliente React Query para cache e sincronização
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutos
      gcTime: 1000 * 60 * 10, // 10 minutos (gcTime substitui cacheTime na v5)
      refetchOnWindowFocus: false, // Otimização para mobile
    },
  },
});

/**
 * Componente raiz da aplicação
 * 
 * Estrutura hierárquica dos provedores:
 * 1. QueryClientProvider - Gerenciamento de estado global
 * 2. TooltipProvider - Sistema de tooltips
 * 3. Toaster components - Sistema de notificações
 * 4. BrowserRouter - Roteamento SPA
 */
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* ADICIONE TODAS AS ROTAS CUSTOMIZADAS ACIMA DA ROTA CATCH-ALL "*" */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
