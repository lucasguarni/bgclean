# Quickstart: Como Configurar os Secrets da Vercel no GitHub

## 1. Vincular o projeto localmente (uma única vez) para obter os IDs
No terminal em `c:\my_development\bgclean`:
```powershell
npx vercel login
npx vercel link
```
Isso criará `.vercel/project.json` (já ignorado pelo Git; adicione `.vercel` no `.gitignore` para garantia extra) contendo:
- `"orgId"` → será o secret **`VERCEL_ORG_ID`**
- `"projectId"` → será o secret **`VERCEL_PROJECT_ID`**

## 2. Criar o Token na Vercel
1. Acesse https://vercel.com/account/tokens
2. Crie um novo token (ex.: `github-actions-bgclean`) e copie o valor → será o secret **`VERCEL_TOKEN`**.

## 3. Cadastrar os 3 Secrets no GitHub
Em `https://github.com/lucasguarni/bgclean/settings/secrets/actions` → **New repository secret**:
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

## 4. Configurar Variáveis de Ambiente na Vercel
No painel do projeto na Vercel (**Settings → Environment Variables**), adicione para **Production** e **Preview**:
- `NEXT_PUBLIC_BRAND_NAME` (`BGClean`)
- `NEXT_PUBLIC_SITE_URL` (seu domínio oficial, ex.: `https://bgclean.com.br`)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (ex.: `5517999999999`)
- `NEXT_PUBLIC_PHONE_DISPLAY` (ex.: `(17) 99999-9999`)
- `NEXT_PUBLIC_CONTACT_EMAIL`
- `NEXT_PUBLIC_INSTAGRAM_URL` (`https://www.instagram.com/bgclean_limpezaespecializada`)
- `NEXT_PUBLIC_INSTAGRAM_HANDLE` (`@bgclean_limpezaespecializada`)
- `LEAD_WEBHOOK_URL` *(opcional — webhook n8n/CRM)*

> **Dica:** Para evitar deploy duplicado, na Vercel em **Settings → Git → Ignored Build Step**, você pode desabilitar o auto-deploy nativo da Vercel se quiser que os deploys aconteçam exclusivamente após os quality gates desta GitHub Action.
