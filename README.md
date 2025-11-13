# 🍻 BarConnect

> 🧠 **Contrato de Mentoria Ativo**  
> Este projeto está sob mentoria estratégica. Cada decisão será tomada com foco em clareza, impacto e evolução.  
> **Princípio Central:** Falar o necessário para o crescimento, não o confortável. Construir uma versão que pensa, age e decide em alto nível.

---

## 📋 Visão Geral

**BarConnect** é uma plataforma digital que conecta bares, restaurantes e eventos a profissionais como bartenders, garçons e copeiros. O sistema atua como **mediador direto**, sem intermediar pagamentos, e tem como foco facilitar contratações rápidas, seguras e organizadas.

### 🎯 Propósito
Criar um aplicativo funcional para portfólio e monetização futura, facilitando a contratação de profissionais para eventos e turnos através de uma plataforma intuitiva, com sistema de reputação e histórico.

### 📱 Divisão da Plataforma
- **SaaS Web** para contratantes (gestão de vagas e profissionais)
- **App Mobile** para prestadores de serviço (recebimento de vagas e candidatura)

---

## 🎯 MVP - Funcionalidades Core

### 🖥️ SaaS Web (Contratantes)
1. **Gestão de Vagas** - Criar, publicar e gerenciar vagas
2. **Avaliação de Profissionais** - Sistema de reputação
3. **Filtros Inteligentes** - Por cidade, função e disponibilidade
4. **Dashboard** - Histórico e métricas de contratações

### 📱 App Mobile (Prestadores)
1. **Notificações em Tempo Real** - Alertas de novas vagas
2. **Cards de Vagas** - Informações completas e claras
3. **Candidatura Rápida** - Um clique para se candidatar
4. **Modo Disponível** - Ativar/desativar com um toque
5. **Chat Interno** - Comunicação antes da contratação

---

## 🛠️ Stack Técnica

### Frontend Web
- **Next.js 14+** - Framework React com SSR
- **TypeScript** - Tipagem estática
- **TailwindCSS** - Estilização utilitária e responsiva
- **Axios** - Cliente HTTP
- **Zustand** - Gerenciamento de estado

### Frontend Mobile
- **React Native + Expo** - Desenvolvimento mobile cross-platform
- **Expo Notifications** - Push notifications
- **React Navigation** - Navegação entre telas

### Backend
- **Node.js + Express** - API RESTful
- **PostgreSQL** via **Prisma ORM** - Banco de dados relacional
- **JWT** - Autenticação segura
- **Supabase/Cloudinary** - Upload de imagens
- **WebSocket** - Chat em tempo real

### Infra & DevOps
- **Vercel** - Deploy frontend web
- **Expo EAS** - Build e deploy mobile
- **Railway/Render** - Deploy backend
- **PostgreSQL Gerenciado** - Banco de dados
- **Git/GitHub** - Versionamento e CI/CD

---

## 📁 Estrutura do Projeto

```
BarConnect/
├── core/                   # Lógica central, utilitários e configurações
│   ├── config/            # Variáveis de ambiente e configurações
│   ├── utils/             # Funções auxiliares reutilizáveis
│   └── types/             # Tipos TypeScript globais
│
├── features/              # Módulos funcionais (arquitetura modular)
│   ├── auth/              # Autenticação (login, registro, JWT)
│   ├── users/             # Gerenciamento de usuários e perfis
│   ├── jobs/              # Vagas e oportunidades
│   ├── applications/      # Candidaturas
│   ├── ratings/           # Avaliações e reputação
│   ├── notifications/     # Notificações em tempo real
│   └── chat/              # Chat interno
│
├── shared/                # Componentes e recursos compartilhados
│   ├── components/        # Botões, inputs, cards, etc.
│   ├── hooks/             # Custom hooks React
│   └── styles/            # Estilos globais e temas
│
├── docs/                  # Documentação técnica e estratégica
│   ├── product-overview.md    # Visão geral do produto
│   ├── personas.md            # Personas detalhadas
│   ├── roadmap.md             # Cronograma de 14 semanas
│   ├── features-specification.md # Especificação de funcionalidades
│   └── architecture.md        # Decisões arquiteturais
│
├── tests/                 # Testes automatizados
│   ├── unit/             # Testes unitários
│   └── integration/      # Testes de integração
│
├── public/               # Assets estáticos
├── .gitignore           # Exclusões Git
├── package.json         # Dependências e scripts
├── tsconfig.json        # Configuração TypeScript
├── progress.md          # Ritual de execução e progresso
└── README.md            # Este arquivo
```

---

## 🚀 Instalação e Execução

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn
- Git
- PostgreSQL (local ou gerenciado)

### Setup Inicial
```bash
# Clone o repositório
git clone <url-do-repo>

# Entre na pasta
cd BarConect

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local

# Inicie o servidor de desenvolvimento
npm run dev
```

### Scripts Disponíveis
- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run start` - Inicia servidor de produção
- `npm run lint` - Executa linter
- `npm run type-check` - Verifica tipos TypeScript
- `npm run test` - Executa testes

---

## 🧩 Módulos Funcionais

### 1. Autenticação (`/features/auth`)
- Cadastro de prestadores e contratantes
- Login com JWT
- Refresh tokens automáticos
- Recuperação de senha

### 2. Usuários (`/features/users`)
- Perfis de prestadores (bartender, garçom, copeiro)
- Perfis de contratantes (bares, restaurantes, eventos)
- Sistema de reputação
- Histórico de trabalhos

### 3. Vagas (`/features/jobs`)
- Criar e publicar vagas
- Listar vagas com filtros
- Detalhes completos da vaga
- Expiração automática

### 4. Candidaturas (`/features/applications`)
- Candidatar-se a vagas
- Aceitar/rejeitar candidaturas
- Cancelamento de candidatura
- Histórico de candidaturas

### 5. Avaliações (`/features/ratings`)
- Avaliar prestadores (1-5 estrelas)
- Avaliar contratantes (1-5 estrelas)
- Comentários e feedback
- Cálculo automático de média

### 6. Notificações (`/features/notifications`)
- Push notifications em tempo real
- Alertas de novas vagas
- Notificações de candidaturas
- Lembretes de avaliação

### 7. Chat (`/features/chat`)
- Comunicação direta prestador-contratante
- Mensagens em tempo real
- Histórico de conversas

---

## 📈 Métricas de Sucesso

### Semana 1-3: Fundação
- ✅ Estrutura de pastas e arquitetura definida
- ✅ Design system e protótipos
- ✅ Identidade visual

### Semana 4-6: Backend
- ✅ Autenticação funcional
- ✅ CRUD completo de vagas e usuários
- ✅ Sistema de avaliações
- ✅ Deploy em staging

### Semana 7-9: Frontend Web
- ✅ Painel do contratante completo
- ✅ Integração com API
- ✅ Testes com usuários reais
- ✅ Deploy em produção

### Semana 10-12: Mobile
- ✅ App mobile funcional
- ✅ Notificações push
- ✅ 100 usuários ativos

### Semana 13-14: Validação
- ✅ Testes e ajustes finais
- ✅ Deploy completo
- ✅ Feedback qualitativo coletado
- ✅ Roadmap de melhorias definido

---

## 🎯 Princípios de Desenvolvimento

### Código
- **Tipagem explícita**: Todo código TypeScript com tipos claros
- **Testes obrigatórios**: Cobertura mínima de 70%
- **Componentização**: Componentes pequenos e reutilizáveis
- **Documentação inline**: JSDoc em funções complexas

### Arquitetura
- **Separação de responsabilidades**: Core, Features, Shared
- **Clean Code**: Funções pequenas, nomes descritivos
- **DRY**: Evitar repetição de lógica
- **SOLID**: Princípios aplicados onde apropriado

### Processo
- **Commits atômicos**: Uma funcionalidade por commit
- **Branches por feature**: `feature/auth`, `feature/jobs`
- **Code review**: Todo PR deve ser revisado
- **Deploy contínuo**: Staging atualizado a cada merge

---

## 🔥 Contrato de Execução

### Antes de Codar
1. Qual problema estou resolvendo agora?
2. Qual impacto essa solução gera no produto?
3. Qual métrica define sucesso?

### Durante o Desenvolvimento
- **Sem improviso**: Sempre com propósito claro
- **Sem débito técnico**: Refatore imediatamente ou crie task
- **Sem código morto**: Delete o que não é usado

### Após Cada Sessão
- Atualizar `progress.md`
- Commitar mudanças
- Definir próximo passo

---

## 📚 Documentação

- **[Visão Geral do Produto](./docs/product-overview.md)** - Funcionalidades, personas e objetivos
- **[Personas](./docs/personas.md)** - Perfis detalhados dos usuários
- **[Roadmap](./docs/roadmap.md)** - Cronograma de 14 semanas
- **[Especificação de Funcionalidades](./docs/features-specification.md)** - Detalhes técnicos de cada módulo
- **[Arquitetura](./docs/architecture.md)** - Decisões arquiteturais

---

## 📞 Contato

**Weverton Gomes**  
🧠 Comprometido com a verdade, disciplina e evolução contínua.

---

> "Cada linha de código é uma decisão. Cada decisão deve gerar impacto."
