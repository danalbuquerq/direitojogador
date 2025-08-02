@echo off
chcp 65001 > nul

REM 🚀 SCRIPT DE INSTALAÇÃO - DANIEL ALBUQUERQUE MACIEL
REM Script para configurar ambiente de desenvolvimento local no Windows

echo 🎯 Iniciando instalação do projeto Daniel Albuquerque Maciel...
echo ==================================================

REM Verificar se Node.js está instalado
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js não encontrado!
    echo 📥 Instale Node.js em: https://nodejs.org/
    echo 💡 Recomendado: Baixe a versão LTS
    pause
    exit /b 1
)

echo ✅ Node.js encontrado:
node --version

REM Verificar se npm está instalado
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm não encontrado!
    pause
    exit /b 1
)

echo ✅ npm encontrado:
npm --version

REM Instalar dependências
echo.
echo 📦 Instalando dependências...
call npm install

if %errorlevel% neq 0 (
    echo ❌ Erro na instalação das dependências!
    echo 💡 Tente: npm cache clean --force
    echo    Depois: npm install
    pause
    exit /b 1
)

echo ✅ Dependências instaladas com sucesso!

REM Criar arquivo .env.local se não existir
if not exist .env.local (
    echo.
    echo 📝 Criando arquivo de configuração local...
    (
        echo # Configurações de desenvolvimento local
        echo VITE_APP_NAME="Daniel Albuquerque Maciel"
        echo VITE_WHATSAPP_NUMBER="5515996946412"
        echo VITE_LAWYER_OAB="472.341"
    ) > .env.local
    echo ✅ Arquivo .env.local criado!
)

REM Verificar estrutura de pastas
echo.
echo 📁 Verificando estrutura do projeto...

set dirs=src\components src\hooks src\pages src\assets public

for %%d in (%dirs%) do (
    if exist "%%d" (
        echo ✅ %%d
    ) else (
        echo ❌ %%d - não encontrado!
    )
)

REM Verificar arquivos principais
echo.
echo 📄 Verificando arquivos principais...

set files=package.json vite.config.ts tailwind.config.ts src\main.tsx src\App.tsx index.html

for %%f in (%files%) do (
    if exist "%%f" (
        echo ✅ %%f
    ) else (
        echo ❌ %%f - não encontrado!
    )
)

REM Instruções finais
echo.
echo 🎉 INSTALAÇÃO CONCLUÍDA!
echo ==================================================
echo.
echo 🚀 Para iniciar o servidor de desenvolvimento:
echo    npm run dev
echo.
echo 🏗️  Para fazer build de produção:
echo    npm run build
echo.
echo 👀 Para visualizar build local:
echo    npm run preview
echo.
echo 🌐 O projeto estará disponível em:
echo    http://localhost:8080
echo.
echo 📚 Documentação do projeto:
echo    - README.md - Informações gerais
echo    - DEPLOY_GUIDE.md - Guia de deploy
echo.
echo 💬 WhatsApp configurado para: +55 15 99694-6412
echo ⚖️  OAB/SP: 472.341
echo.
echo 🆘 Em caso de problemas:
echo    1. Verifique se todas as dependências foram instaladas
echo    2. Execute: npm cache clean --force
echo    3. Execute: rmdir /s node_modules ^&^& npm install
echo.
echo ✨ Bom desenvolvimento!
echo.
pause