# Projeto A Veloz · Design System e protótipos

Protótipos navegáveis do Supermercado A Veloz, feitos com Next.js, TypeScript, Tailwind CSS, Framer Motion e Lucide. Tudo usa dados fictícios e nada se conecta ao sistema de produção.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000 e escolha **App do cliente** (ou vá direto em http://localhost:3000/cliente).

No computador o app aparece dentro de um iPhone, com um painel ao lado para pular entre as telas e ver cada estado (carregando, erro, vazio, sem conexão). No celular ele ocupa a tela inteira.

## Onde fica cada coisa

| Pasta | O que tem |
| --- | --- |
| `design-system/tokens/tokens.json` | Fonte única de cores, tipos, espaços, raios, sombras e movimento. `npm run tokens` gera o `tokens.css`. |
| `design-system/components/` | Componentes do Design System (botões, preço, card de produto, contador, campos, avisos, barra de abas...). |
| `apps/cliente/` | App do cliente: dados de mentira, estado e as telas Home, Detalhe do produto e Carrinho. |
| `assets/` | Logo, mascote e fotos do manual oficial da marca. |
| `docs/` | Auditoria da fase 1, inventário de telas e o brief do app do cliente. |
| `PRODUCT.md` | Contexto de produto usado nas decisões de design. |

## Validação

As três telas do app do cliente estão em validação. As outras 58 telas só começam depois do aceite.

## Ver as telas sem instalar nada

As imagens de cada tela e de cada estado ficam em `docs/telas/`:

- `visao-geral.png`: o app dentro do iPhone com o painel de estados
- `home.png`, `detalhe-do-produto.png`, `carrinho.png`: todos os estados de cada tela

## Ver o protótipo pelo navegador

Publicado no Netlify (site estático, dados fictícios, fora dos buscadores):
https://aveloz-prototipo-app-cliente.netlify.app/cliente/
