# 📘 Documentação Oficial — Projeto BarConnect

> 🧠 **Contrato de Mentoria Ativo**  
> Este documento reflete decisões estratégicas de produto. Cada funcionalidade deve gerar valor mensurável.

---

## 1. 💡 Visão Geral

**BarConnect** é uma plataforma digital que conecta bares, restaurantes e eventos a profissionais como bartenders, garçons e copeiros. O sistema atua como **mediador direto**, sem intermediar pagamentos, e tem como foco facilitar contratações rápidas, seguras e organizadas.

### Divisão da Plataforma
- **SaaS Web** para contratantes (gestão de vagas e profissionais)
- **App Mobile** para prestadores de serviço (recebimento de vagas e candidatura)

---

## 2. 🎯 Objetivo do Projeto

Criar um **aplicativo funcional para portfólio e monetização futura**, com foco em:

- ✅ Contratação de profissionais para eventos e turnos
- ✅ Comunicação clara entre contratante e prestador
- ✅ Sistema de reputação e histórico
- ✅ Interface intuitiva e responsiva

---

## 3. 👤 Personas

### João "Jota" Silva — Bartender Freelancer
- **Idade:** 27 anos
- **Localização:** Campo Grande – MS
- **Profissão:** Bartender freelancer
- **Objetivos:** Trabalhar em eventos com rapidez, construir reputação
- **Frustrações:** Vagas sem informações claras, falta de retorno, pouca transparência nos pagamentos
- **Frase-chave:** *"Se tiver evento hoje à noite, me chama. Só preciso saber onde, quanto e o que vai ter no bar."*

### Carlos Mendes — Copeiro Experiente
- **Idade:** 32 anos
- **Localização:** Campo Grande – MS
- **Profissão:** Copeiro em eventos e restaurantes
- **Objetivos:** Trabalhar em eventos com estrutura organizada, ser reconhecido pela agilidade e limpeza
- **Frustrações:** Falta de clareza sobre funções, pouca valorização da função, dificuldade em mostrar experiência
- **Frase-chave:** *"Se o lugar tiver estrutura e respeito, eu faço acontecer."*

### Rafael Lima — Garçom Freelancer
- **Idade:** 25 anos
- **Localização:** Campo Grande – MS
- **Profissão:** Garçom em bares e eventos
- **Objetivos:** Trabalhar em eventos movimentados e bem pagos, evitar confusão na comunicação
- **Frustrações:** Vagas incompletas, falta de retorno, contratantes que não respeitam acordos
- **Frase-chave:** *"Me chama, mas manda tudo certinho: hora, lugar e valor."*

### Mariana Costa — Contratante (Gerente de Bar/Eventos)
- **Idade:** 34 anos
- **Localização:** Campo Grande – MS
- **Profissão:** Gerente de bar e produtora de eventos
- **Objetivos:** Contratar profissionais confiáveis com rapidez, manter histórico e reputação
- **Frustrações:** Dificuldade em encontrar profissionais disponíveis, processos manuais e sem histórico
- **Frase-chave:** *"Preciso de alguém bom, disponível e que chegue no horário. E preciso disso agora."*

---

## 4. 🧩 Estrutura de Uso

### 🖥️ Contratante (SaaS Web)

**Funcionalidades principais:**
- Criar e publicar vagas com:
  - Data e horário
  - Local
  - Valor do pagamento
  - Requisitos (ex: uniforme, experiência)
- Avaliar prestadores após o serviço
- Visualizar perfis com reputação e experiência
- Aplicar filtros por cidade, função e disponibilidade
- Acompanhar histórico e métricas em dashboard

### 📱 Prestador de Serviço (App Mobile)

**Funcionalidades principais:**
- Receber notificações em tempo real sobre novas vagas
- Visualizar cards com informações completas
- Candidatar-se com um clique
- Ativar o modo "disponível para trabalhar" com um toque
- Avaliar contratantes e acompanhar histórico
- Utilizar chat interno para tirar dúvidas antes da contratação

---

## 5. 🔧 Funcionalidades Principais

| Contratante | Prestador de Serviço |
|-------------|---------------------|
| Criar vagas | Visualizar vagas disponíveis |
| Publicar cards | Candidatar-se com um clique |
| Avaliar profissionais | Avaliar contratantes |
| Filtros e histórico | Notificações e modo disponível |

---

## 6. 🧠 Recursos Inteligentes

- ✅ Sistema de reputação baseado em avaliações (modelo Uber/iFood)
- ✅ Filtros por localização, tipo de serviço e valor
- ✅ Histórico completo de serviços prestados
- ✅ Chat interno para comunicação antes da contratação

---

## 7. 📱 Interface Simples e Objetiva

- Tela inicial com **cards de vagas**
- Perfil com **avaliações, histórico e preferências**
- **Notificações em tempo real**
- Modo **"disponível para trabalhar"** com um toque

---

## 8. 💰 Monetização (Etapa Futura)

- **Plano gratuito** com acesso básico
- **Plano premium** para contratantes (destaque de vagas)
- **Taxa simbólica** por contratação (opcional)
- **Publicidade** de marcas do setor (uniformes, utensílios, bebidas)

---

## 9. ✅ Heurísticas de Nielsen Aplicadas

| Nº | Princípio | Aplicação no BarConnect |
|----|-----------|------------------------|
| 1️⃣ | Visibilidade do status | Feedback ao publicar vaga ou se candidatar |
| 2️⃣ | Linguagem familiar | Termos simples como "vaga de bartender" |
| 3️⃣ | Controle do usuário | Cancelar candidatura facilmente |
| 4️⃣ | Consistência | Ícones e botões padronizados |
| 5️⃣ | Prevenção de erros | Validação de campos obrigatórios |
| 6️⃣ | Reconhecimento | Filtros visíveis e dropdowns |
| 7️⃣ | Eficiência | Modo "disponível" com um toque |
| 8️⃣ | Minimalismo | Cards com informações essenciais |
| 9️⃣ | Recuperação de erros | Mensagens claras e úteis |
| 🔟 | Ajuda e documentação | FAQ ou botão de ajuda no menu |

---

## 10. 🧪 Tecnologias Planejadas

### Front-end
- **Next.js 14+** - Framework React com SSR
- **Tailwind CSS** - Estilização utilitária
- **Leaflet** ou **Google Maps JS API** - Mapas e localização
- **Axios** - Cliente HTTP

### Back-end
- **Node.js + Express** - API REST
- **PostgreSQL** via **Prisma ORM** - Banco de dados
- **JWT** - Autenticação segura
- **Supabase** ou **Cloudinary** - Upload de imagens

### Infraestrutura
- **Deploy front-end:** Vercel
- **Deploy back-end:** Render ou Railway
- **Banco:** PostgreSQL gerenciado

---

## 11. 🗺️ Mapa de Navegação (Fluxos UX)

### Prestador de Serviço
```
Onboarding → Home → Vagas → Detalhes → Candidatar-se → Avaliar → Histórico
```

### Contratante
```
Login → Painel → Criar vaga → Publicar → Receber candidaturas → Avaliar → Histórico
```

---

## 12. 📜 Regras de Negócio

1. Um prestador **só pode se candidatar a uma vaga por vez**
2. Vagas **expiram automaticamente** após a data do evento
3. Avaliações **só podem ser feitas após o serviço concluído**
4. Contratantes podem **ocultar prestadores indesejados**
5. Prestadores podem **ativar/desativar modo "disponível"**

---

## 13. 📋 Critérios de Aceitação

- ✅ Cadastro e login funcionam com validação e feedback
- ✅ Vagas aparecem com todos os dados essenciais
- ✅ Botão "Candidatar-se" envia confirmação e atualiza status
- ✅ Avaliações são registradas e exibidas corretamente
- ✅ Filtros funcionam por cidade, função e valor

---

## 14. 🧪 Plano de Testes

### Testes Unitários
- Lógica de filtros
- Sistema de reputação
- Autenticação JWT

### Testes de Integração
- API + front-end
- Fluxo completo de candidatura

### Testes Manuais
- Usabilidade
- Fluxo de candidatura end-to-end

**Ferramentas sugeridas:** Jest, Postman, Cypress

---

## 15. 🎨 Identidade Visual (em desenvolvimento)

- **Paleta de cores:** Tons vibrantes com contraste para leitura
- **Tipografia:** Moderna e legível (ex: Inter, Poppins)
- **Estilo:** Cards com bordas suaves, ícones intuitivos
- **Layout base:** Grid responsivo, foco em mobile-first

---

## 16. 📊 Indicadores de Sucesso

- Nº de vagas publicadas por semana
- Taxa de resposta dos prestadores
- Avaliação média dos usuários
- Tempo médio entre publicação e contratação
- Nº de usuários ativos por mês

---

> **Princípio de Produto:** Cada funcionalidade deve resolver um problema real das personas identificadas.
