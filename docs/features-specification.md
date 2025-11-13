# 🧩 Especificação de Funcionalidades — BarConnect

> 🧠 **Contrato de Mentoria Ativo**  
> Cada funcionalidade deve ter propósito claro, critérios de aceitação e métricas de sucesso.

---

## 📋 Estrutura de Módulos

```
features/
├── auth/              # Autenticação e autorização
├── users/             # Gerenciamento de usuários
├── jobs/              # Vagas e oportunidades
├── applications/      # Candidaturas
├── ratings/           # Avaliações e reputação
├── notifications/     # Notificações em tempo real
└── chat/              # Comunicação interna
```

---

## 🔐 Módulo: Autenticação (`/features/auth`)

### Objetivo
Permitir que usuários criem contas, façam login e mantenham sessões seguras.

### Funcionalidades

#### 1. Cadastro de Usuário
**Endpoint:** `POST /api/auth/register`

**Campos obrigatórios:**
- Nome completo
- E-mail
- Senha (mínimo 8 caracteres)
- Tipo de usuário (prestador | contratante)
- Telefone
- Cidade

**Validações:**
- E-mail único no sistema
- Senha com mínimo 8 caracteres
- Telefone no formato correto
- Cidade válida

**Critérios de Aceitação:**
- ✅ Usuário recebe e-mail de confirmação
- ✅ Senha é criptografada com bcrypt
- ✅ Token JWT é retornado
- ✅ Mensagens de erro são claras e específicas

#### 2. Login
**Endpoint:** `POST /api/auth/login`

**Campos obrigatórios:**
- E-mail
- Senha

**Resposta:**
```json
{
  "token": "jwt_token_here",
  "refreshToken": "refresh_token_here",
  "user": {
    "id": "uuid",
    "name": "João Silva",
    "email": "joao@example.com",
    "type": "prestador",
    "avatar": "url"
  }
}
```

**Critérios de Aceitação:**
- ✅ Token JWT válido por 24h
- ✅ Refresh token válido por 7 dias
- ✅ Erro 401 para credenciais inválidas
- ✅ Rate limiting de 5 tentativas por minuto

#### 3. Refresh Token
**Endpoint:** `POST /api/auth/refresh`

**Critérios de Aceitação:**
- ✅ Token expirado gera novo token automaticamente
- ✅ Refresh token inválido retorna erro 401

#### 4. Logout
**Endpoint:** `POST /api/auth/logout`

**Critérios de Aceitação:**
- ✅ Token é invalidado
- ✅ Refresh token é removido

---

## 👤 Módulo: Usuários (`/features/users`)

### Objetivo
Gerenciar perfis de prestadores e contratantes.

### Funcionalidades

#### 1. Perfil do Prestador
**Campos:**
- Nome completo
- Foto de perfil
- Profissão (bartender | garçom | copeiro)
- Cidade
- Avaliação média (calculada)
- Número de trabalhos concluídos
- Modo "disponível" (on/off)
- Bio (opcional)

**Endpoint:** `GET /api/users/:id`

**Critérios de Aceitação:**
- ✅ Avaliação é calculada automaticamente
- ✅ Perfil público exibe apenas informações relevantes
- ✅ Prestador pode editar seu próprio perfil

#### 2. Perfil do Contratante
**Campos:**
- Nome do estabelecimento
- Logo
- Endereço
- Cidade
- Avaliação média
- Número de contratações

**Critérios de Aceitação:**
- ✅ Contratante pode adicionar múltiplos estabelecimentos
- ✅ Avaliação média é pública

---

## 💼 Módulo: Vagas (`/features/jobs`)

### Objetivo
Permitir que contratantes criem, publiquem e gerenciem vagas.

### Funcionalidades

#### 1. Criar Vaga
**Endpoint:** `POST /api/jobs`

**Campos obrigatórios:**
- Título da vaga
- Tipo de profissional (bartender | garçom | copeiro)
- Data e horário
- Local (endereço completo)
- Valor do pagamento
- Descrição (requisitos, uniforme, etc.)

**Campos opcionais:**
- Número de vagas
- Experiência necessária

**Critérios de Aceitação:**
- ✅ Data não pode ser no passado
- ✅ Valor deve ser maior que zero
- ✅ Vaga é publicada imediatamente
- ✅ Prestadores na mesma cidade recebem notificação

#### 2. Listar Vagas
**Endpoint:** `GET /api/jobs`

**Filtros:**
- Cidade
- Tipo de profissional
- Valor mínimo/máximo
- Data

**Resposta:**
```json
{
  "jobs": [
    {
      "id": "uuid",
      "title": "Bartender para evento corporativo",
      "type": "bartender",
      "date": "2025-11-20T19:00:00Z",
      "location": "Rua XV, 123 - Campo Grande",
      "value": 150,
      "employer": {
        "name": "Bar do João",
        "rating": 4.8
      }
    }
  ],
  "total": 25,
  "page": 1,
  "limit": 10
}
```

**Critérios de Aceitação:**
- ✅ Vagas são ordenadas por data (mais próximas primeiro)
- ✅ Vagas expiradas não aparecem
- ✅ Filtros funcionam corretamente

#### 3. Detalhes da Vaga
**Endpoint:** `GET /api/jobs/:id`

**Critérios de Aceitação:**
- ✅ Exibe todas as informações da vaga
- ✅ Exibe perfil do contratante
- ✅ Exibe número de candidatos
- ✅ Botão "Candidatar-se" visível se elegível

---

## 📝 Módulo: Candidaturas (`/features/applications`)

### Objetivo
Gerenciar candidaturas de prestadores a vagas.

### Funcionalidades

#### 1. Candidatar-se
**Endpoint:** `POST /api/applications`

**Critérios de Aceitação:**
- ✅ Prestador só pode se candidatar a uma vaga por vez
- ✅ Contratante recebe notificação
- ✅ Status inicial: "pendente"
- ✅ Erro se vaga já expirou

#### 2. Aceitar Candidatura
**Endpoint:** `PATCH /api/applications/:id/accept`

**Critérios de Aceitação:**
- ✅ Status muda para "aceito"
- ✅ Prestador recebe notificação
- ✅ Outras candidaturas são rejeitadas automaticamente

#### 3. Cancelar Candidatura
**Endpoint:** `DELETE /api/applications/:id`

**Critérios de Aceitação:**
- ✅ Prestador pode cancelar a qualquer momento
- ✅ Contratante recebe notificação

---

## ⭐ Módulo: Avaliações (`/features/ratings`)

### Objetivo
Sistema de reputação bidirecional.

### Funcionalidades

#### 1. Avaliar Prestador
**Endpoint:** `POST /api/ratings/worker`

**Campos:**
- Nota (1-5 estrelas)
- Comentário (opcional)
- Pontualidade (1-5)
- Profissionalismo (1-5)
- Qualidade do trabalho (1-5)

**Critérios de Aceitação:**
- ✅ Avaliação só pode ser feita após o serviço
- ✅ Média é recalculada automaticamente
- ✅ Comentário tem limite de 500 caracteres

#### 2. Avaliar Contratante
**Endpoint:** `POST /api/ratings/employer`

**Campos:**
- Nota (1-5 estrelas)
- Comentário (opcional)
- Clareza da vaga (1-5)
- Condições de trabalho (1-5)
- Pagamento conforme acordado (1-5)

**Critérios de Aceitação:**
- ✅ Avaliação só pode ser feita após o serviço
- ✅ Média é recalculada automaticamente

---

## 🔔 Módulo: Notificações (`/features/notifications`)

### Objetivo
Manter usuários informados em tempo real.

### Tipos de Notificações

#### Para Prestadores
- Nova vaga compatível com perfil
- Candidatura aceita
- Candidatura rejeitada
- Lembrete de vaga próxima
- Solicitação de avaliação

#### Para Contratantes
- Nova candidatura recebida
- Lembrete para avaliar prestador
- Prestador cancelou candidatura

**Critérios de Aceitação:**
- ✅ Notificações em tempo real (push no mobile)
- ✅ Histórico de notificações acessível
- ✅ Usuário pode desativar tipos específicos

---

## 💬 Módulo: Chat (`/features/chat`)

### Objetivo
Permitir comunicação direta entre contratante e prestador antes da contratação.

### Funcionalidades

#### 1. Enviar Mensagem
**Endpoint:** `POST /api/chat/messages`

**Critérios de Aceitação:**
- ✅ Chat só habilitado após candidatura
- ✅ Mensagens em tempo real (WebSocket)
- ✅ Histórico de mensagens salvo

#### 2. Listar Conversas
**Endpoint:** `GET /api/chat/conversations`

**Critérios de Aceitação:**
- ✅ Conversas ordenadas por última mensagem
- ✅ Indicador de mensagens não lidas

---

## 📊 Métricas de Sucesso por Módulo

| Módulo | Métrica Principal | Meta |
|--------|------------------|------|
| Autenticação | Taxa de conclusão de cadastro | > 80% |
| Vagas | Tempo médio de contratação | < 24h |
| Candidaturas | Taxa de resposta de contratantes | > 70% |
| Avaliações | % de serviços avaliados | > 60% |
| Notificações | Taxa de abertura | > 50% |
| Chat | Tempo médio de resposta | < 2h |

---

> **Princípio de Funcionalidades:** Simplicidade, clareza e impacto. Cada feature deve resolver um problema real das personas.
