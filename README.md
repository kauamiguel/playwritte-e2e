# E2E — Ecossistema Conecta (Playwright)

Testes end-to-end com Playwright, sessão reutilizável após login e estrutura por entidades (login, cursos, etc.).

## Pré-requisitos

- Node.js 18+
- Credenciais de um usuário de teste no ambiente **dev**

## Configuração

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

Edite `.env`:

| Variável | Descrição |
|----------|-----------|
| `E2E_LOGIN_URL` | URL de login (padrão: dev-login) |
| `E2E_USER_EMAIL` | E-mail do usuário de teste |
| `E2E_USER_PASSWORD` | Senha |
| `E2E_APP_BASE_URL` | URL base Autorya (ex.: `https://dev-autorya.ecossistemaconecta.com.br`) |
| `E2E_MY_COURSES_URL` | URL da listagem de cursos (opcional) |
| `E2E_FOLDER_BASE_NAME` | Nome base das pastas incrementais (padrão: `Mirai`) |

## Como funciona a sessão

1. O projeto **`setup`** roda `tests/auth/auth.setup.ts`, faz login e grava cookies/localStorage em `.auth/user.json`.
2. Os testes do projeto **`authenticated`** reutilizam esse arquivo — não precisam logar de novo.
3. O projeto **`login`** roda só `login.spec.ts` sem sessão salva (formulário e fluxo de login isolado).

## Comandos

```bash
# Todos os testes (setup + login + authenticated)
npm test

# Só testes de login (sem depender da sessão salva para outros specs)
npm run test:login

# Interface visual
npm run test:ui

# Relatório HTML
npm run report
```

## Estrutura

```
e2e/
├── playwright.config.ts
├── src/
│   ├── config/env.ts          # variáveis de ambiente
│   ├── fixtures/index.ts      # test estendido com page objects
│   └── pages/
│       ├── base.page.ts
│       ├── login.page.ts
│       └── courses.page.ts    # expandir para outras entidades
└── tests/
    ├── auth/
    │   ├── auth.setup.ts      # salva sessão
    │   └── login.spec.ts
    ├── courses/
    │   └── courses.spec.ts
    └── folders/
        └── folders.spec.ts
```

## Novos fluxos / entidades

1. Crie `src/pages/<entidade>.page.ts` estendendo `BasePage`.
2. Registre no `src/fixtures/index.ts`.
3. Adicione `tests/<entidade>/<entidade>.spec.ts` — serão executados no projeto **authenticated** automaticamente.

## Próximos passos

- Informar `E2E_APP_BASE_URL` e rotas reais de cursos para completar `CoursesPage` e os asserts.
- Adicionar novas pastas em `tests/` (ex.: `turmas`, `usuarios`) seguindo o mesmo padrão.
