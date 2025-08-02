#!/bin/bash

# 🚀 SCRIPT DE INSTALAÇÃO - DANIEL ALBUQUERQUE MACIEL
# Script para configurar ambiente de desenvolvimento local

echo "🎯 Iniciando instalação do projeto Daniel Albuquerque Maciel..."
echo "=================================================="

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado!"
    echo "📥 Instale Node.js em: https://nodejs.org/"
    echo "💡 Recomendado: Use NVM para gerenciar versões"
    echo "   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash"
    echo "   nvm install node"
    exit 1
fi

echo "✅ Node.js encontrado: $(node --version)"

# Verificar se npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não encontrado!"
    exit 1
fi

echo "✅ npm encontrado: $(npm --version)"

# Instalar dependências
echo ""
echo "📦 Instalando dependências..."
npm install

# Verificar se instalação foi bem-sucedida
if [ $? -ne 0 ]; then
    echo "❌ Erro na instalação das dependências!"
    echo "💡 Tente: npm cache clean --force && npm install"
    exit 1
fi

echo "✅ Dependências instaladas com sucesso!"

# Criar arquivo .env.local se não existir
if [ ! -f .env.local ]; then
    echo ""
    echo "📝 Criando arquivo de configuração local..."
    cat > .env.local << EOL
# Configurações de desenvolvimento local
VITE_APP_NAME="Daniel Albuquerque Maciel"
VITE_WHATSAPP_NUMBER="5515996946412"
VITE_LAWYER_OAB="472.341"
EOL
    echo "✅ Arquivo .env.local criado!"
fi

# Verificar estrutura de pastas
echo ""
echo "📁 Verificando estrutura do projeto..."

required_dirs=(
    "src/components"
    "src/hooks"
    "src/pages"
    "src/assets"
    "public"
)

for dir in "${required_dirs[@]}"; do
    if [ -d "$dir" ]; then
        echo "✅ $dir"
    else
        echo "❌ $dir - não encontrado!"
    fi
done

# Verificar arquivos principais
echo ""
echo "📄 Verificando arquivos principais..."

required_files=(
    "package.json"
    "vite.config.ts"
    "tailwind.config.ts"
    "src/main.tsx"
    "src/App.tsx"
    "index.html"
)

for file in "${required_files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file - não encontrado!"
    fi
done

# Instruções finais
echo ""
echo "🎉 INSTALAÇÃO CONCLUÍDA!"
echo "=================================================="
echo ""
echo "🚀 Para iniciar o servidor de desenvolvimento:"
echo "   npm run dev"
echo ""
echo "🏗️  Para fazer build de produção:"
echo "   npm run build"
echo ""
echo "👀 Para visualizar build local:"
echo "   npm run preview"
echo ""
echo "🌐 O projeto estará disponível em:"
echo "   http://localhost:8080"
echo ""
echo "📚 Documentação do projeto:"
echo "   - README.md - Informações gerais"
echo "   - DEPLOY_GUIDE.md - Guia de deploy"
echo ""
echo "💬 WhatsApp configurado para: +55 15 99694-6412"
echo "⚖️  OAB/SP: 472.341"
echo ""
echo "🆘 Em caso de problemas:"
echo "   1. Verifique se todas as dependências foram instaladas"
echo "   2. Execute: npm cache clean --force"
echo "   3. Execute: rm -rf node_modules && npm install"
echo ""
echo "✨ Bom desenvolvimento!"