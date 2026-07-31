# Guia do Primeiro Mês — QA em Telemedicina

## Contexto
Você entrou como QA em uma empresa de telemedicina. O projeto **não tem nenhum tipo de teste** hoje. Seu objetivo no primeiro mês: entender o produto, mapear os riscos e criar uma base de testes que agregue valor rápido.

> Regra de ouro: testar o que **mais quebra** e o que **mais impacta** se falhar. Não tente cobrir tudo.

---

## Semana 1 — Conhecimento e Smoke Tests

### Objetivo
Entender o produto e garantir que o básico funciona.

### Ações
- [ ] Pedir acesso a todos os ambientes (dev, staging, produção) e ao repositório
- [ ] Conhecer a arquitetura: frontend, backend, banco de dados, integrações (com quem o time QA/DEV já falou sobre isso?)
- [ ] Identificar os fluxos críticos do negócio de telemedicina:
  - [ ] Login e recuperação de senha
  - [ ] Busca de médico/especialidade
  - [ ] Visualização de agenda e disponibilidade
  - [ ] Agendamento de consulta
  - [ ] Realização de consulta (vídeo/chat)
  - [ ] Pagamento/reembolso
  - [ ] Prescrição e laudos
  - [ ] Cancelamento e remarcação
- [ ] Criar checklist de smoke manual dos fluxos acima e executar em staging
- [ ] Registrar bugs encontrados (bug tracker, com prints, passos e dados usados)
- [ ] Mapear regras de negócio críticas (pergunte aos devs e ao PO/PM):
  - Quais validações são inegociáveis? (ex: horário livre, CPF válido, prescrição digital)
  - Quais erros já ocorreram em produção? (histórico de bugs = mina de ouro)

### Entregáveis
- Checklist de smoke manual
- Documento com fluxos críticos e riscos mapeados
- Lista de bugs/bloqueios reportados

### Dica
Na primeira semana, gaste tempo **conversando com devs e PM**. Pergunte: "Qual bug de produção doeu mais no último ano?" — isso define sua prioridade de testes.

---

## Semana 2 — Testes Unitários (regras de negócio)

### Objetivo
Criar rede de segurança na lógica que mais falha.

### Ações
- [ ] Escolher framework de teste unitário do projeto (Vitest/Jest — geralmente Vitest para projetos Vite)
- [ ] Configurar o ambiente de teste (jsdom, testing-library)
- [ ] Escrever testes para a lógica pura de maior risco:
  - Validações de formulário (CPF, e-mail, telefone, data de nascimento)
  - Cálculos (valor de consulta, taxas, reembolsos)
  - Lógica de agendamento (sobreposição de horários, dias disponíveis)
  - Formatação de dados (data/hora para exibição)
- [ ] Escrever testes de componentes para os componentes mais usados:
  - Formulários (validação, estados de erro)
  - Calendário de agenda (seleção, bloqueio de horários)
  - Listas (filtro, paginação)
- [ ] Combinar com o time: unitários rodam no CI em **todo push/PR**

### Entregáveis
- Suite de testes unitários (meta inicial: 30-50 testes nos fluxos críticos)
- CI configurado para rodar unitários em todo PR

### Dica
NÃO crie testes para "tudo". Comece pelo que já quebrou antes ou pelo que é inegociável para o negócio.

---

## Semana 3 — E2E dos Fluxos Críticos

### Objetivo
Automatizar os fluxos de ponta a ponta mais importantes.

### Ações
- [ ] Escolher/validar a ferramenta (Playwright é o padrão de mercado)
- [ ] Criar estrutura de testes E2E (helpers de login, fixtures, dados de teste)
- [ ] Automatizar os 3-5 fluxos mais críticos (nessa ordem):
  1. Login + busca de médico + agendamento + confirmação na lista de consultas
  2. Cancelamento/remarcação de consulta
  3. Fluxo de consulta (sala de vídeo/chat) — se viável tecnicamente
  4. Fluxo de prescrição/laudo
  5. Fluxo de pagamento
- [ ] Definir smoke: marcar os testes mais rápidos com `@smoke` para rodar em todo push
- [ ] Configurar E2E completo no CI para rodar na main ou antes de deploy

### Entregáveis
- Suite E2E dos fluxos críticos
- Pipeline com smoke (rápido, todo push) e E2E completo (main/deploy)

### Dica
Um E2E que falha constantemente (flaky) é pior que não ter teste — o time para de confiar no pipeline. Priorize **estabilidade** sobre **quantidade**.

---

## Semana 4 — Integração, Documentação e Melhoria Contínua

### Objetivo
Consolidar a estratégia e medir resultados.

### Ações
- [ ] Revisar a pirâmide de testes do projeto:
  - Muitos unitários (base) → alguns de integração → poucos E2E (topo)
- [ ] Medir: quantos bugs os testes capturaram? Onde ainda dói?
- [ ] Adicionar cobertura de acessibilidade (essencial em telemedicina — público idoso, deficiências)
- [ ] Documentar a estratégia de QA (este documento pode ser o ponto de partida)
- [ ] Definir metas do segundo mês junto ao time:
  - Cobertura de regras críticas
  - E2E de novos fluxos
  - Testes de desempenho (consultas de vídeo!) ou segurança
- [ ] Combinar rotina: quando os testes rodam, quem olha os resultados, como novos bugs entram como teste de regressão

### Entregáveis
- Estratégia de QA documentada e aprovada pelo time
- Métricas simples (testes por área, bugs capturados no CI)
- Plano do segundo mês

---

## Resumo — Estratégia de Testes para Telemedicina

```
Fluxos de vídeo/consulta  →  E2E (poucos, estáveis)
Pagamento e prescrição    →  E2E + unit (alto impacto)
Agendamento/disponibilidade→  Unit (lógica complexa) + smoke E2E
Validações de formulário  →  Unit (muitos, baratos)
```

| Camada | Ferramenta | Onde roda | Frequência |
|---|---|---|---|
| Unit | Vitest/Jest | CI | Todo push/PR |
| Smoke | Playwright `@smoke` | CI | Todo push/PR |
| E2E completo | Playwright | CI | Main/deploy |
| Manual exploratório | — | Manual | Conforme release |

---

## Checklists rápidos

### Semana 1
- [ ] Acessos liberados
- [ ] Fluxos críticos mapeados
- [ ] Smoke manual executado
- [ ] Bugs reportados

### Semana 2
- [ ] Framework de unit configurado
- [ ] Testes de validações críticas
- [ ] Unit no CI

### Semana 3
- [ ] Playwright configurado
- [ ] 3-5 E2E dos fluxos críticos
- [ ] Smoke + E2E completo no CI

### Semana 4
- [ ] Estratégia documentada
- [ ] Métricas coletadas
- [ ] Plano do segundo mês definido
