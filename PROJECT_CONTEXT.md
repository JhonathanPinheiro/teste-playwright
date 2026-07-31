# PROJECT CONTEXT

## Objetivo do projeto
Aplicação React para praticar automação e testes E2E com Playwright. Contém páginas e componentes interativos (formulário com validação, galeria de componentes) que servem como alvo para cenários de teste.

## Stack
- **React 19** com **TypeScript**
- **Vite 6** (bundler e dev server)
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **React Router DOM v7** (roteamento SPA)
- **Playwright 1.52** (testes E2E)
- **Node 24.18**, **npm 11.16**

## Arquitetura
SPA com roteamento client-side. Componentes em `src/components/`, páginas em `src/pages/`. Testes E2E em `tests/`. O Vite dev server é usado tanto para desenvolvimento quanto como alvo dos testes (Playwright sobe o servidor automaticamente via `webServer`).

## Estrutura do projeto
```
/
├── package.json              # Dependências e scripts
├── tsconfig.json             # Config TypeScript
├── vite.config.ts            # Config Vite + Vitest (jsdom, setup)
├── playwright.config.ts      # Config Playwright
├── index.html                # Entry point HTML
├── PROJECT_CONTEXT.md        # Memória de contexto do projeto
├── GUIA_QA_PRIMEIRO_MES.md   # Guia do 1º mês como QA (telemedicina)
├── PLANO_PRIMEIRO_SPRINT.md  # Plano dia a dia do 1º sprint (15 dias)
├── .github/workflows/ci.yml  # CI: unit + smoke (todo push/PR), E2E (main)
└── src/
    ├── main.tsx              # Bootstrap (React + BrowserRouter)
    ├── App.tsx               # Layout (navbar) e rotas
    ├── index.css             # @import "tailwindcss"
    ├── vite-env.d.ts         # Tipos Vite
    ├── components/
    │   ├── Button.tsx        # Botão com variantes, tamanhos e loading
    │   └── Select.tsx        # Select com opções, placeholder, tamanhos e erro
    ├── pages/
    │   ├── Home.tsx          # Landing page com links para as demais páginas
    │   ├── FormPage.tsx      # Formulário com validação (nome, email, país)
    │   └── ComponentsPage.tsx  # Galeria exibindo variantes dos componentes
    └── test/
        ├── setup.ts          # Cleanup + jest-dom para testes unitários
        ├── Button.test.tsx   # 9 testes unitários do Button
        ├── Select.test.tsx   # 6 testes unitários do Select
        └── validation.test.ts # 4 testes da lógica de validação
└── tests/
    └── example.spec.ts       # 7 testes E2E (2 marcados @smoke)
```

## Funcionalidades
- [x] **Button** — variantes (primary/secondary/danger/ghost), tamanhos (sm/md/lg), loading, disabled
- [x] **Select** — opções dinâmicas, placeholder, tamanhos (sm/md/lg), estado de erro
- [x] **Home** — página inicial com navegação para as outras seções
- [x] **FormPage** — cadastro com campos nome, email e país; validação no submit; feedback de sucesso
- [x] **ComponentsPage** — vitrine com todas as variantes de Button e Select
- [x] **Navegação** — navbar com links ativos entre Home / Formulário / Componentes
- [x] **Testes E2E** — 7 testes cobrindo navegação, validação de formulário e interação com componentes (2 marcados `@smoke`)
- [x] **Testes unitários** — 19 testes (Vitest + Testing Library) para Button, Select e lógica de validação
- [x] **CI (GitHub Actions)** — `.github/workflows/ci.yml`: unit + smoke em todo push/PR; E2E completo na main
- [x] **Guia QA** — `GUIA_QA_PRIMEIRO_MES.md` com plano do 1º mês como QA em telemedicina

## Decisões técnicas
| Decisão | Motivo |
|---------|--------|
| Vite como bundler | Leve, rápido, bom para SPA e compatível com Playwright |
| Tailwind v4 + `@tailwindcss/vite` | Configuração mínima (sem postcss.config.js) |
| `data-testid` nos elementos | Facilita a localização nos testes sem depender de classes ou texto |
| `webServer` no Playwright | Auto-start do dev server antes dos testes |
| Validação no submit (não onBlur) | Simula formulários reais e permite testar estados de erro mais previsíveis |
| Vitest para unitários | Integra nativamente com Vite; jsdom + Testing Library |
| Vitest `include` restrito a `src/**` | Evita que o Playwright (tests/) seja executado pelo Vitest |
| Tags `@smoke` nos testes críticos | CI roda `--grep @smoke` (rápido) em todo push; E2E completo só na main |
| CI em 3 jobs (unit, smoke, e2e) | Custo: unit+smoke em todo PR, E2E completo apenas na main |

## Padrões e regras
- Componentes em `src/components/`, páginas em `src/pages/`
- Interfaces `ComponentProps` estendendo atributos HTML nativos
- Tipos de variantes/tamanhos como `type`
- Classes Tailwind mapeadas em `Record<Tipo, string>`
- Exportação nomeada (`export function Component`)
- `className` com default `''` concatenado ao final
- Spreading de props residuais com `...rest`
- Elementos interativos com `data-testid` para testes
- Testes em português (descrevem comportamento em PT-BR)
- Testes unitários em `src/test/` com nome `*.test.tsx`
- Testes E2E em `tests/` com nome `*.spec.ts`
- Testes E2E críticos/rápidos marcados com `@smoke`

## Problemas encontrados
- ~~Select.tsx importava `ReactNode` sem usar~~ (resolvido)
- ~~Teste de navegação falhava por `strict mode violation` (dois links "Formulário")~~ resolvido com `exact: true`
- ~~Testes unitários falhavam por falta de cleanup entre testes~~ resolvido com `afterEach(cleanup)` no setup.ts
- ~~Vitest executava os arquivos do Playwright~~ resolvido com `include: ['src/**/*.{test,spec}.{ts,tsx}']`

## Pendências
- [ ] Nenhuma pendência no momento.

## Próximos passos
Aguardando definição do usuário.

## Estado atual
Projeto no GitHub (`github.com/JhonathanPinheiro/teste-playwright`, branch `main`). CI do GitHub Actions **validado com sucesso no primeiro push** (3 jobs: unit, smoke, e2e — todos verdes). 3 páginas funcionais, 2 componentes reutilizáveis, 7 testes E2E (2 `@smoke`) e 19 testes unitários passando. Guia do primeiro mês como QA criado.

## Última tarefa
Validação do pipeline CI no GitHub Actions — todos os jobs passaram no push inicial (unit, smoke e e2e rodando em Linux).

## Observações importantes
- Playwright está configurado para Chromium apenas (pode-se adicionar Firefox/WebKit depois)
- Dev server roda em `localhost:5173` (porta padrão Vite)
- Para rodar testes: `npm run test:e2e` (E2E), `npm test` (unitários)
- Para rodar apenas smoke: `npx playwright test --grep "@smoke"`
- Para abrir UI do Playwright: `npm run test:e2e:ui`
- Remote: `git@github.com:JhonathanPinheiro/teste-playwright.git` (SSH)
- Projeto usa npm; não commitar lockfiles de outros gerenciadores (pnpm já ocorreu uma vez)
