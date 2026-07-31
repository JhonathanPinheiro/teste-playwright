# Plano — Primeiro Sprint (Dias 1–15) como QA em Telemedicina

> Objetivo do sprint: entender o produto, mapear riscos, criar smoke de tudo que é crítico e deixar a base de testes pronta.

---

## SEMANA 1 — Conhecimento + Smoke (Dias 1–5)

### Dia 1 — Acessos, contexto e arquitetura

**Objetivo:** conseguir tudo que precisa para trabalhar e entender o ecossistema.

- [ ] Pedir acessos: repositório, staging, produção (se autorizado), bug tracker (Jira/Linear), banco de dados de staging
- [ ] Configurar ambiente: instalar dependências, subir o projeto localmente
- [ ] Rodar o smoke manual mais básico: app abre? login funciona?
- [ ] Criar página de reuniões com o time: quem é PO, devs, tech lead
- [ ] Anotar nomes das tecnologias (front, back, infra) — pergunte, não adivinhe

**Perguntas para o tech lead/devs:**
- Como funciona o deploy? (frequência, pipeline)
- Onde os logs e erros são monitorados?
- Quais as integrações externas? (pagamento, vídeo, prontuário)

**Entregável:** ambiente rodando + lista de acessos + mapa mental do sistema (1 página)

---

### Dia 2 — Mapear fluxos críticos

**Objetivo:** saber o que é inegociável no negócio de telemedicina.

- [ ] Andar com um dev ou PO pelos fluxos principais (navegue você mesmo, não só assista):
  - [ ] Login e recuperação de senha
  - [ ] Busca de médico/especialidade
  - [ ] Visualização de agenda/disponibilidade
  - [ ] Agendamento de consulta
  - [ ] Consulta (vídeo/chat)
  - [ ] Pagamento
  - [ ] Prescrição/laudo
- [ ] Para cada fluxo, anotar: passo a passo, dados necessários, regras críticas
- [ ] Perguntar ao time: **"Qual bug de produção doeu mais no último ano?"**

**Perguntas para PO/PM:**
- Quais regras são inegociáveis? (ex: não pode agendar horário já ocupado)
- O que acontece se um fluxo quebrar? (perda de dinheiro, risco de saúde, multa regulatória)

**Entregável:** documento de fluxos críticos com risco (alto/médio/baixo)

---

### Dia 3 — Smoke manual em staging

**Objetivo:** garantir que o básico funciona HOJE, antes de automatizar.

- [ ] Executar checklist de smoke manual nos fluxos críticos (fluxos de risco alto/médio)
- [ ] Para cada teste anotar: resultado, prints, dados usados, observações
- [ ] Registrar bugs encontrados no tracker (passos para reproduzir + print + ambiente)
- [ ] Classificar bugs: bloqueante / alto / médio / baixo

**Dica:** não "explore" demais hoje — foque em validar o fluxo principal de ponta a ponta. Exploração profunda fica para dias de teste exploratório (dias 7-8).

**Entregável:** checklist de smoke executado + bugs reportados

---

### Dia 4 — Regras de negócio + dados de teste

**Objetivo:** entender as regras que serão alvo dos testes automatizados.

- [ ] Levantar com PO/devs as validações e regras mais importantes:
  - Validações de formulário (CPF, e-mail, data, CRM do médico)
  - Lógica de agenda (sobreposição, horários bloqueados, fuso)
  - Cálculos (valores, taxas, reembolso)
- [ ] Identificar dados de teste necessários (usuários, médicos, cartões de teste)
- [ ] Verificar se existe ambiente com dados realistas para automação
- [ ] Definir com o time: onde os testes E2E rodam? (staging é estável?)

**Entregável:** lista de regras de negócio prioritárias + inventário de dados de teste

---

### Dia 5 — Planejar automação + definir escopo

**Objetivo:** sair da semana 1 com um plano claro.

- [ ] Escolher ferramentas (Playwright padrão de mercado; Vitest se for Vite)
- [ ] Definir com o time o fluxo que vira E2E primeiro (o de maior risco ou o que mais quebra)
- [ ] Definir quais regras entram nos testes unitários
- [ ] Combinar CI: unit + smoke em todo push/PR; E2E completo na main/deploy
- [ ] Apresentar o plano em 15 min para o time (feedback rápido)
- [ ] Atualizar bug tracker com tarefas da semana 2

**Entregável:** plano de automação aprovado pelo time

---

## SEMANA 2 — Automação (Dias 6–15)

### Dias 6–7 — Setup + testes unitários iniciais
- [ ] Configurar Vitest/Testing Library no projeto
- [ ] Escrever unitários das 5 regras de negócio de maior risco
- [ ] Configurar CI para rodar unit em todo PR

### Dias 8–9 — Testes exploratórios manuais
- [ ] Explorar áreas ainda não testadas (cadastro de médico, painel admin, relatórios)
- [ ] Registrar bugs e gaps de cobertura
- [ ] Adicionar ao plano o que apareceu de novo

### Dias 10–12 — Primeiros E2E
- [ ] Configurar Playwright + webServer no projeto
- [ ] Automatizar o fluxo principal completo (ex: login → buscar médico → agendar → confirmar)
- [ ] Automatizar 1 fluxo de regressão importante (ex: cancelamento)
- [ ] Marcar os rápidos como `@smoke`
- [ ] Configurar smoke no CI (todo push) + E2E completo (main)

### Dias 13–14 — Estabilizar
- [ ] Rodar a suite completa várias vezes e corrigir testes flaky
- [ ] Garantir que o CI está 100% verde
- [ ] Documentar: como rodar testes, como criar novos testes, padrões do projeto

### Dia 15 — Review do sprint
- [ ] Apresentar ao time: o que foi criado, o que os testes já pegaram, o que vem depois
- [ ] Definir metas do próximo sprint (mais E2E? mais unit? acessibilidade?)
- [ ] Atualizar documentação de QA

---

## Resumo do sprint

| Camada | Quantidade meta | Onde roda |
|---|---|---|
| Unit (regras críticas) | 15–30 testes | CI em todo push |
| Smoke E2E | 3–5 testes | CI em todo push |
| E2E completo | 2–5 fluxos | CI na main |

## Regras de ouro do primeiro sprint
1. **Não escreva teste para tudo** — teste o que já quebrou ou o que é inegociável
2. **Teste flaky é pior que falta de teste** — estabilidade > quantidade
3. **Pergunte sempre** — você ainda está aprendendo o produto, e isso é esperado
4. **Documente pouco, mas o suficiente** — um README de QA curto salva o próximo QA (e você daqui a 3 meses)
5. **Cada bug reportado vira um candidato a teste de regressão** — anote o nome do bug no ticket
