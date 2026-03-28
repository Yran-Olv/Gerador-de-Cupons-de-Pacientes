# Gerador de Cupons Bioklin - Multivus Informática

Este projeto é uma aplicação full-stack desenvolvida para o **Laboratório Análises Clínicas Bioklin**. Ele permite a busca de pacientes através da API do sistema **Clinicando** e a geração de cupons térmicos personalizados para impressoras de 58mm.

**Desenvolvido por:** Multivus Informática  
**Contato:** (34) 93300-5932

---

## Funcionalidades

- **Busca por CPF:** Integração direta com a API do Clinicando.
- **Impressão Térmica:** Layout otimizado para bobinas de 58mm (48mm de área de impressão).
- **Interface Moderna:** Desenvolvido com React, Tailwind CSS e Lucide Icons.
- **Backend Seguro:** Proxy em Express para gerenciar tokens de API e evitar erros de CORS.

---

## Requisitos do Sistema

- **Node.js:** v18 ou superior
- **NPM:** v9 ou superior
- **VPS:** Ubuntu 20.04 ou 22.04 LTS
- **Domínio/IP Público:** Com porta 3000 liberada no firewall.

---

## Como Abrir o Sistema sem Digitar Comandos (Windows)

Para facilitar o uso diário, você pode configurar o servidor para iniciar sozinho com o Windows. Assim, basta clicar no ícone do **PWA (Aplicativo)** na sua área de trabalho e ele já estará funcionando.

### 1. Usar o Atalho "start-bioklin.bat"
Criei um arquivo chamado `start-bioklin.bat` na pasta do projeto. 
- Basta dar **dois cliques** nele para ligar o servidor. 
- Uma janela preta (Prompt) abrirá e deve ficar aberta enquanto você usa o sistema.

### 2. Iniciar Automaticamente com o Windows
Se você quer que o servidor ligue assim que você liga o computador:
1. Aperte as teclas `Windows + R` no seu teclado.
2. Digite `shell:startup` e aperte Enter. Isso abrirá a pasta de "Inicializar" do Windows.
3. Clique com o botão direito no arquivo `start-bioklin.bat` (na pasta do projeto) e selecione **Criar Atalho**.
4. Arraste esse **Atalho** para dentro da pasta que você abriu no passo 2.

**Pronto!** Agora, toda vez que você ligar o PC, o servidor Bioklin ligará sozinho em segundo plano. Você só precisará clicar no ícone do PWA para começar a trabalhar.

---

## Guia de Instalação em Windows (Localhost)

Você pode rodar este projeto localmente no seu computador Windows para testes ou uso em rede local.

### 1. Requisitos Prévios
- Instale o **Node.js** (versão LTS recomendada) baixando em: [nodejs.org](https://nodejs.org/)
- (Opcional) Instale o **Git** para clonar o repositório: [git-scm.com](https://git-scm.com/)

### 2. Baixar o Projeto
- Se tiver o Git: `git clone <URL_DO_REPOSITORIO>`
- Ou baixe o arquivo ZIP do projeto e extraia em uma pasta.

### 3. Instalar Dependências
Abra o **Prompt de Comando (CMD)** ou **PowerShell** na pasta do projeto e execute:
```cmd
npm install
```

### 4. Configurar Variáveis de Ambiente
Crie um arquivo chamado `.env` na pasta raiz do projeto e adicione:
```env
CLINICANDO_API_KEY=pEjsvn3KSBXUq8WUyiqcbdSKPVKAwtTU
```

### 5. Rodar o Projeto
Para iniciar o servidor de desenvolvimento:
```cmd
npm run dev
```
O sistema estará disponível em: `http://localhost:3000`

---

## Guia de Instalação em VPS Ubuntu

Siga os passos abaixo para instalar e rodar o projeto no seu servidor.

### 1. Preparar o Ambiente

Atualize o sistema e instale o Node.js:

```bash
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git
```

### 2. Clonar o Projeto

```bash
git clone <URL_DO_SEU_REPOSITORIO> bioklin-generator
cd bioklin-generator
```

### 3. Instalar Dependências

```bash
npm install
```

### 4. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```bash
nano .env
```

Cole o seguinte conteúdo (substituindo pela sua chave real):

```env
CLINICANDO_API_KEY=pEjsvn3KSBXUq8WUyiqcbdSKPVKAwtTU
NODE_ENV=production
```

### 5. Compilar o Projeto

Gere a build de produção do frontend e do backend:

```bash
npm run build
```

### 6. Gerenciar o Processo com PM2

O PM2 garante que o aplicativo continue rodando mesmo após reiniciar o servidor:

```bash
sudo npm install -g pm2
pm2 start dist/server.cjs --name bioklin-app
pm2 save
pm2 startup
```

### 7. Configurar Firewall (Opcional)

Se o seu servidor tiver o UFW ativo, libere a porta 3000:

```bash
sudo ufw allow 3000/tcp
```

---

## Configurações da Impressora Térmica

Para melhores resultados em impressoras como a POS-58:

- **Largura do Papel:** 58mm
- **Margens:** 0mm (configurado via CSS no projeto)
- **Escala:** 100% ou "Ajustar à área de impressão"

---

## Suporte

Para suporte técnico ou modificações, entre em contato com a **Multivus Informática**:
- **Telefone/WhatsApp:** (34) 93300-5932
