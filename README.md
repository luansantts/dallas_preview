# Dallas Menu

Interface em Next.js para o cardápio digital da rede Dallas. O projeto consome dados do backend da Dallas, mas também possui mocks locais para homologação visual.

## Requisitos

- Node.js 18+
- npm 9+ ou yarn 1.22+

## Instalação

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Configure o arquivo `.env.local` (ver seção abaixo).

3. Execute em desenvolvimento:

   ```bash
   npm run dev
   ```

## Variáveis de ambiente

| Variável | Descrição |
| --- | --- |
| `NEXT_PUBLIC_BACKEND_BASE_URL` | URL base para o backend real **ou** `/` para usar as rotas mockadas. |
| `NEXT_PUBLIC_BASE_URL` | URL pública do site (usada nos redirects). |
| `NEXT_PUBLIC_BASE_URL_DOMAIN` | Domínio raiz (ex.: `localhost:3000`). |
| `NEXT_PUBLIC_BASE_URL_NAME_BASE_DOMAIN` | Subdomínio que deve cair na home “genérica”. |
| `NEXT_PUBLIC_USE_MOCK_API` | `true` para usar os JSON de `public/json` em qualquer ambiente. |
| `NEXT_PUBLIC_API_USER` / `NEXT_PUBLIC_API_PASS` (opcional) | Usuário e senha para Basic Auth, se o backend exigir (expostos no front). |

> :information_source: As variáveis `NEXT_PUBLIC_API_USER` e `NEXT_PUBLIC_API_PASS` ficam embutidas no bundle cliente. Use apenas credenciais específicas para ambientes de teste.

Exemplo de `.env.local` para homologação com mock:

```env
NEXT_PUBLIC_BACKEND_BASE_URL=/
NEXT_PUBLIC_BASE_URL=https://dallaspreview.netlify.app
NEXT_PUBLIC_BASE_URL_DOMAIN=dallaspreview.netlify.app
NEXT_PUBLIC_BASE_URL_NAME_BASE_DOMAIN=dallaspreview
NEXT_PUBLIC_USE_MOCK_API=true
```

Quando `NEXT_PUBLIC_USE_MOCK_API=true`, o `next.config.js` expõe os seguintes endpoints, servindo os arquivos de `public/json`:

- `/home/:subdomain`
- `/:userId/grupodeproduto`
- `/:userId/produtos`
- `/:userId/promocao`

Assim, o layout atualizado pode ser homologado sem depender do backend.

Para conectar no backend real, basta:

1. Definir `NEXT_PUBLIC_USE_MOCK_API=false` (ou remover a variável).
2. Apontar `NEXT_PUBLIC_BACKEND_BASE_URL` para a URL real, ex.: `https://api-hml.dallas.com/`.
3. Informar as credenciais via `API_USER`/`API_PASS` (se necessário).

## Rotina de deploy

1. Ajuste as variáveis no provedor de hospedagem (Netlify/Vercel).
2. Faça `npm run build` para validar localmente.
3. Suba as mudanças no repositório e gere o deploy.

> :warning: As mudanças recentes alteram apenas o **design** da página de produto. Nenhuma regra de negócio (cálculo de valores, adicionais, carrinho etc.) foi modificada.

## Dúvidas

Em caso de dúvidas sobre os mocks ou para conectar a outro backend, consulte o time de desenvolvimento ou abra uma issue no repositório.
