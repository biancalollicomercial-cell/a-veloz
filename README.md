# Projeto A Veloz · Design System e protótipos

Protótipos navegáveis do Supermercado A Veloz, feitos com Next.js, TypeScript, Tailwind CSS, Framer Motion e Lucide. Tudo usa dados fictícios e nada se conecta ao sistema de produção.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000 e escolha **App do cliente** ou **App do entregador** (ou vá direto em http://localhost:3000/cliente e http://localhost:3000/entregador).

No computador o app aparece dentro de um iPhone, com um painel ao lado para pular entre as telas e ver cada estado (carregando, erro, vazio, sem conexão). No celular ele ocupa a tela inteira.

## Onde fica cada coisa

| Pasta | O que tem |
| --- | --- |
| `design-system/tokens/tokens.json` | Fonte única de cores, tipos, espaços, raios, sombras e movimento. `npm run tokens` gera o `tokens.css`. |
| `design-system/components/` | Componentes do Design System (botões, preço, card de produto, contador, campos, avisos, barra de abas...). |
| `apps/cliente/` | App do cliente: dados de mentira, estado e as 16 telas do inventário, com folhas e diálogo. |
| `apps/entregador/` | App do entregador: as 13 telas do inventário, da oferta de rota até a entrega confirmada com código. |
| `apps/admin/` | Painel administrativo: as 16 páginas, o menu por perfil e o painel do protótipo para trocar perfil e estado. |
| `assets/` | Logo, mascote e fotos do manual oficial da marca. |
| `docs/` | Auditoria da fase 1, inventário de telas e o brief do app do cliente. |
| `PRODUCT.md` | Contexto de produto usado nas decisões de design. |

## Validação

Home, Detalhe do produto e Carrinho foram aprovadas. As outras 13 telas, o onboarding, a tela de criar conta, as animações e o mapa da rota estão prontos e em validação.

O app do entregador e o painel administrativo estão prontos e em validação. O site vem depois.

### App do entregador: o que dá para testar

Entre com qualquer e-mail válido e o código 123456. O dia começa no meio da rota R-218, indo para a Marina (o mesmo pedido 4829 que ela acompanha no app do cliente). No celular, uma nova rota chega sozinha alguns segundos depois de entrar.

- Nova rota com 30 segundos para responder; nos últimos 10, o relógio fica amarelo e pulsa. Aceitar e Recusar ficam embaixo, perto do polegar.
- Parada com as ações na ordem real: cobrar (quando é dinheiro ou cartão), confirmar com o código de 4 números, ou registrar um problema.
- Pagamento em dinheiro calcula o troco e não deixa seguir com valor menor que o total.
- Aviso fixo de GPS e de conexão em qualquer aba, acima da barra de abas.
- Rota concluída vai para o Histórico e o ganho entra no Extrato.

### Pontos para validar com a loja

- O que acontece quando o entregador pega uma rota com outra em andamento. No protótipo, ela entra como "Próxima rota".
- O texto final sobre privacidade da localização.
- Prazo para contestar multa e prazo de resposta da loja (no protótipo aparece só "Dá para contestar até sex, 04/12" como exemplo).

### Painel administrativo: o que dá para testar

O painel abre como Paula, da gerência, às 12:10 de uma quarta. Os pedidos são os mesmos dos dois apps: a Marina com o 4827 e o 4829, o Rafael na rota R-218.

- Dashboard com o agora da loja, faturamento por dia, mais vendidos, alertas de estoque e pedidos recentes. Todo gráfico tem "Ver tabela".
- Pedidos: avançar status, abrir o detalhe e cancelar com motivo obrigatório.
- Separação: fila pelo prazo, checklist por corredor e item em falta com troca sugerida ao cliente.
- Despacho: mapa ao vivo, atribuir rota a quem está livre e decidir ocorrências.
- Tudo o que muda entra na Auditoria, com quem fez e quando. Analytics baixa uma planilha de verdade com os dados fictícios.
- O botão "Protótipo", no canto de baixo, troca o perfil (Equipe, Gerência, Administrador, sem login) e mostra os estados vazio, carregando e estoque baixo.

### Pontos para validar no painel

- Quem vê o quê em cada perfil. No protótipo, Notificações e Auditoria são só do administrador, e a equipe não abre catálogo, planos, fidelidade, entregadores, entregas nem analytics.
- Valores de exemplo: planos mensais, regras de pontos, recompensas, tarifas por parada e por km, metas com bônus.
- Se o cliente responde a troca de item pelo app e o que acontece quando ele não responde. No protótipo, sem resposta o item sai do pedido.

## Ver as telas sem instalar nada

As imagens de cada tela e de cada estado ficam em `docs/telas/`:

- `visao-geral.png`: todas as telas lado a lado
- `admin/`: as 16 páginas do painel, uma imagem por página com os estados, mais `admin/visao-geral.png`
- `entregador/`: as 13 telas do app do entregador, uma imagem por tela com todos os estados, e `entregador/visao-geral.png`
- uma imagem por tela com todos os estados: `splash`, `onboarding`, `home`, `categorias`, `busca`, `filtros-da-busca`, `detalhe-do-produto`, `carrinho`, `finalizar-compra`, `pedido-confirmado-pix`, `meus-pedidos`, `acompanhar-pedido`, `perfil`, `favoritos`, `entrar`, `criar-conta`, `adicionar-contato`, `sair-da-conta`

## Ver o protótipo pelo navegador

Publicado no Netlify (site estático, dados fictícios, fora dos buscadores):
https://aveloz-prototipo-app-cliente.netlify.app/cliente/
https://aveloz-prototipo-app-cliente.netlify.app/entregador/
https://aveloz-prototipo-app-cliente.netlify.app/admin/
