# Deploy

Este arquivo é a fonte de verdade para o deploy do projeto.

## Frontend principal

O site principal é publicado na raiz de `https://bernardokra.com.br/` (domínio próprio, registrado no registro.br). O endereço antigo `https://bernardo-kra.github.io/` redireciona para ele.

- Fonte: branch `main` deste repositório.
- Workflow: `.github/workflows/deploy-root.yml`.
- Destino: repositório `bernardo-kra/bernardo-kra.github.io`.
- Base do Vite: `/`.
- Branch publicada: `gh-pages` no repositório de destino.
- Secret necessário: `ACTIONS_DEPLOY_KEY`, contendo a chave SSH privada de deploy.

Todo push em `main` executa `npm ci`, `npm run build` e publica `dist`. O arquivo `public/.nojekyll` impede o processamento por Jekyll.

O workflow usa Node.js 22 LTS.

### Configuração da chave de deploy

Crie um par de chaves exclusivo para o deploy, sem senha:

```bash
ssh-keygen -t ed25519 -C "portfolio-github-pages" -f ~/.ssh/portfolio_pages_deploy_key -N ""
```

Configure as chaves nos repositórios:

1. No repositório `bernardo-kra/bernardo-kra.github.io`, abra **Settings > Deploy keys**, adicione o conteúdo de `~/.ssh/portfolio_pages_deploy_key.pub` e habilite **Allow write access**.
2. No repositório deste projeto, abra **Settings > Secrets and variables > Actions**, crie o secret `ACTIONS_DEPLOY_KEY` e cole o conteúdo completo de `~/.ssh/portfolio_pages_deploy_key`.
3. No repositório de destino, configure o GitHub Pages para publicar a branch `gh-pages` a partir da raiz (`/`).
4. Exclua os dois arquivos locais depois de cadastrar as chaves.

A chave privada não deve ser adicionada ao Git. Para revogar o deploy, remova a deploy key do repositório de destino e o secret do repositório de origem.

## Frontend na Vercel

O `vercel.json` da raiz descreve um deploy Vite alternativo:

- Build: `npm run build`
- Saída: `dist`
- Framework: Vite

Como o site usa `base: '/'`, ele deve ser servido na raiz do domínio. Não configure o diretório `backend` para esse projeto Vercel.

## Backend no Render

O backend de produção é referenciado pelo frontend como `https://portfolio-backed-ll6j.onrender.com`, configurado pela variável de repositório `VITE_BACKEND_URL`. A configuração está em `backend/render.yaml`.

O workflow aguarda até dez minutos por uma revisão Git no `/api/health`
que contenha a última alteração do diretório `backend` antes de publicar o
frontend. Alterações apenas no frontend não exigem um novo deploy da API.
Render deve estar ligado à branch
`main` com deploy automático habilitado. O campo público `revision` vem de
`RENDER_GIT_COMMIT`, sem expor credenciais. Se o backend não atualizar, o
workflow falha e mantém a publicação anterior do GitHub Pages.

Ao criar o serviço no Render:

- Root Directory: `backend`
- Build Command: `npm ci && npm run build`
- Start Command: `npm start`
- Health Check: `/api/health`

Configure as credenciais Firebase listadas em [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md).

## Validação antes do deploy

```bash
npm ci
npm --prefix backend ci
npm run build:full
npm run preview
```

Verifique a home e as rotas diretas. O arquivo `public/404.html` faz o fallback das rotas no GitHub Pages.

O build também gera `dist/portfolio/index.html` com o mesmo HTML da entrada
principal. Isso permite servir a aplicação atual quando o host redireciona
`/portfolio` para `/portfolio/`. Antes de iniciar o React, a entrada remove a
barra final da URL com `history.replaceState`, preservando parâmetros e âncoras
sem provocar outro redirecionamento HTTP.

Se `/portfolio/` continuar entregando uma publicação antiga após o deploy,
verifique se há um GitHub Pages de projeto ativo no repositório `portfolio`
ocupando esse caminho. Nesse caso, desative essa publicação antiga e mantenha
o site principal no repositório `bernardo-kra.github.io`.

## Observações

- Não use `/portfolio/` como base enquanto o destino for o domínio raiz.
- Não publique simultaneamente outro workflow no GitHub Pages deste repositório.
- O diretório `api/` contém funções Vercel independentes do backend Express; ele deve ser revisado antes de qualquer unificação das APIs.

## SEO e Google Search Console

As páginas indexáveis ficam em `src/seo/routes.ts` (título, descrição e texto
de cada uma). No build, `build/seoPages.ts` grava um `index.html` por página
(`/portfolio/`, `/pomodoro/` e as demais) com o próprio título, canonical e
conteúdo legível sem JavaScript, e gera o `sitemap.xml`. Página nova que deve
aparecer no Google: adicione-a nessa lista.

Para verificar o site no Google Search Console pelo método "Tag HTML", copie
só o valor de `content` da tag que o Google mostrar e crie a variável de
repositório `VITE_GOOGLE_SITE_VERIFICATION` em **Settings > Secrets and
variables > Actions > Variables**. O próximo deploy injeta a tag
`google-site-verification` em todas as páginas.
