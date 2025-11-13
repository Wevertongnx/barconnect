# 📆 Roadmap e Cronograma — Projeto BarConnect

> 🧠 **Contrato de Mentoria Ativo**  
> Este cronograma reflete execução estratégica. Cada fase deve gerar progresso mensurável.

---

## 🕒 Tempo Total Estimado: 12 a 14 semanas

---

## 🔹 Fase 1: Prototipação e UX (Semana 1)

### 🎯 Objetivo
Definir a estrutura visual e funcional do projeto com base nas personas e heurísticas.

### ✅ Tarefas

- [ ] Definir escopo funcional com base nas personas (bartender, copeiro, garçom, contratante)
- [ ] Criar mapa de funcionalidades (painel web + app mobile)
- [ ] Elaborar fluxos de navegação (prestador e contratante)
- [ ] Criar wireframes de baixa fidelidade (papel ou ferramenta como Whimsical)
- [ ] Validar fluxos com base nas heurísticas de Nielsen

### 📊 Entregáveis
- Mapa de funcionalidades
- Definição de personas
- Fluxos UX
- Wireframes

---

## 🔹 Fase 2: UI Design e Identidade Visual (Semanas 2–3)

### 🎯 Objetivo
Criar a aparência visual do projeto com foco em clareza, acessibilidade e estética.

### ✅ Tarefas

- [ ] Definir paleta de cores e tipografia (ex: Inter, Poppins)
- [ ] Criar componentes visuais: cards, botões, inputs, menus
- [ ] Montar layout das telas principais no Figma:
  - Home (prestador)
  - Lista de vagas
  - Detalhes da vaga
  - Painel do contratante
  - Tela de avaliação
- [ ] Criar protótipos navegáveis para testes de usabilidade
- [ ] Validar consistência visual e textual

### 📊 Entregáveis
- Identidade visual definida
- Layout das páginas (Figma)
- Protótipos navegáveis

---

## 🔹 Fase 3: Back-end (Semanas 4–6)

### 🎯 Objetivo
Construir a API REST e a lógica de negócios do sistema.

### ✅ Tarefas

- [ ] Configurar ambiente Node.js + Express
- [ ] Criar estrutura em camadas (controllers, services, repositories)
- [ ] Modelar banco de dados relacional com PostgreSQL via Prisma ORM
- [ ] Implementar autenticação com JWT
- [ ] Criar rotas:
  - Cadastro/login
  - CRUD de vagas
  - CRUD de usuários
  - Sistema de avaliações
  - Upload de imagens (Supabase ou Cloudinary)
- [ ] Testar rotas com Postman

### 📊 Entregáveis
- Configuração do servidor
- Autenticação funcional
- CRUD de bares e vagas
- Sistema de avaliações
- Upload de imagens

---

## 🔹 Fase 4: Front-end Web (Semanas 7–9)

### 🎯 Objetivo
Desenvolver o painel web para contratantes com foco em responsividade e integração.

### ✅ Tarefas

- [ ] Iniciar projeto com React ou Next.js
- [ ] Integrar Tailwind CSS para estilização
- [ ] Criar páginas:
  - Login/cadastro
  - Painel de vagas
  - Criar vaga
  - Histórico e avaliações
- [ ] Integrar com API usando Axios
- [ ] Testar filtros e visualização de perfis
- [ ] Validar responsividade (desktop e mobile)

### 📊 Entregáveis
- Setup do projeto
- Layout responsivo
- Integração com API
- Páginas principais
- Filtros funcionais
- Painel administrativo

---

## 🔹 Fase 5: Front-end Mobile (Semanas 10–12)

### 🎯 Objetivo
Desenvolver o app mobile para prestadores com foco em agilidade e notificações.

### ✅ Tarefas

- [ ] Iniciar projeto com React Native + Expo
- [ ] Criar telas:
  - Home com cards de vagas
  - Detalhes da vaga
  - Perfil do usuário
  - Avaliação de contratantes
- [ ] Implementar modo "disponível para trabalhar"
- [ ] Integrar com API REST
- [ ] Configurar push notifications (Expo Notifications)
- [ ] Testar fluxo completo de candidatura

### 📊 Entregáveis
- App mobile funcional
- Notificações em tempo real
- Fluxo de candidatura completo

---

## 🔹 Fase 6: Testes e Ajustes (Semana 13)

### 🎯 Objetivo
Garantir estabilidade, usabilidade e correção de erros.

### ✅ Tarefas

- [ ] Testes manuais de todos os fluxos
- [ ] Validação de critérios de aceitação
- [ ] Ajustes de UI/UX com base em feedback
- [ ] Revisão das heurísticas de Nielsen
- [ ] Testes de integração entre front-end e back-end

### 📊 Entregáveis
- Todos os fluxos validados
- Bugs corrigidos
- UI/UX ajustada

---

## 🔹 Fase 7: Deploy e Publicação (Semana 14)

### 🎯 Objetivo
Colocar o projeto no ar com estrutura estável e domínio configurado.

### ✅ Tarefas

- [ ] Deploy do front-end (Vercel)
- [ ] Deploy do back-end (Render ou Railway)
- [ ] Configuração de domínio personalizado
- [ ] Testes finais em produção
- [ ] Documentação técnica e de uso

### 📊 Entregáveis
- Projeto no ar
- Domínio configurado
- Documentação completa

---

## 📊 Cronograma Visual

| Fase | Semanas | Status | Progresso |
|------|---------|--------|-----------|
| Fase 1 - Prototipação e UX | 1 | 🔴 Não iniciada | 0% |
| Fase 2 - UI Design | 2-3 | 🔴 Não iniciada | 0% |
| Fase 3 - Back-end | 4-6 | 🔴 Não iniciada | 0% |
| Fase 4 - Front-end Web | 7-9 | 🔴 Não iniciada | 0% |
| Fase 5 - Front-end Mobile | 10-12 | 🔴 Não iniciada | 0% |
| Fase 6 - Testes | 13 | 🔴 Não iniciada | 0% |
| Fase 7 - Deploy | 14 | 🔴 Não iniciada | 0% |

**Legenda:**
- 🔴 Não iniciada
- 🟡 Em andamento
- 🟢 Concluída

---

## 🎯 Marcos Críticos

### Semana 3: Design Validado
- Protótipos navegáveis aprovados
- Identidade visual definida
- Componentes desenhados

### Semana 6: API Funcional
- Autenticação funcionando
- CRUD completo
- Testes de API concluídos

### Semana 9: Web Funcional
- Painel do contratante operacional
- Integração com API completa
- Deploy em staging

### Semana 12: Mobile Funcional
- App mobile operacional
- Notificações funcionando
- Fluxo completo testado

### Semana 14: Produção
- Aplicação no ar
- Domínio configurado
- Pronto para validação de usuários reais

---

> **Princípio de Execução:** Cada semana deve ter progresso tangível e mensurável. Sem progresso, sem avanço.
