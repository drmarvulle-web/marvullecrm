# Cadastro de Leads/Clientes (Next.js + TypeScript + SQLite)

App web simples com:
- Lista de leads (nome, telefone, status)
- Cadastro e edição de leads
- Busca por nome/telefone
- Dados persistidos localmente em SQLite

## 1) Pré-requisitos (Windows)

1. Instale o **Node.js LTS** (recomendado 20+):
   - https://nodejs.org/
2. Verifique no PowerShell:
   ```powershell
   node -v
   npm -v
   ```

## 2) Baixar o projeto

Se estiver usando Git:

```powershell
git clone <URL_DO_REPOSITORIO>
cd marvullecrm
```

Ou extraia o `.zip` e abra a pasta no terminal.

## 3) Instalar dependências

```powershell
npm install
```

## 4) Rodar em desenvolvimento

```powershell
npm run dev
```

Abra no navegador: [http://localhost:3000](http://localhost:3000)

## 5) Build de produção e execução

```powershell
npm run build
npm start
```

## 6) Testes/checks recomendados

```powershell
npm run lint
npm run typecheck
```

## 7) Onde ficam os dados

O banco SQLite é criado automaticamente em:

```text
data/leads.sqlite
```

> Se quiser “zerar” os dados, pare o app e apague esse arquivo.

## Estrutura principal

```text
src/app/leads/page.tsx          # Tela de listagem
src/app/leads/new/page.tsx      # Tela de criação
src/app/leads/[id]/page.tsx     # Tela de edição
src/app/api/leads/*             # API de leads
src/lib/db.ts                   # Acesso ao SQLite
```
