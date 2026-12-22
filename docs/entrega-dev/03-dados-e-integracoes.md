# Dados e integrações

O protótipo não chama nenhuma API. Tudo vem dos arquivos `apps/*/data.ts`, que são dados fictícios. Este documento diz **do que cada tela precisa**, para o time ligar às APIs que já existem. Nada aqui pede mudança nas APIs atuais: se faltar algum dado, a decisão é do time de desenvolvimento com a loja.

## Antes de ligar: o que muda do protótipo para a produção

O protótipo tomou atalhos que não servem para dados de verdade:

| No protótipo | Na produção |
| --- | --- |
| Dinheiro em reais com vírgula flutuante (`24.9`) | Centavos inteiros (`2490`), para não errar arredondamento em total, troco e desconto. |
| Datas já escritas para ler (`"Hoje, 11:05"`, `"Seg., 30 nov."`) | Data e hora completas (ISO 8601). O texto "Hoje" ou "Ontem" é montado na tela. |
| Ícone no lugar da foto (`icon: LucideIcon`) | URL da foto do produto. O espaço reservado continua para quando a foto não carregar. |
| Estado em memória que some ao recarregar | Carrinho guardado (no aparelho e na conta), sessão real, pedidos vindos do servidor. |
| Tempos simulados (Pix paga em 15 s, rota chega sozinha) | Eventos do servidor (veja "Tempo real" abaixo). |

## Modelos que não batem entre os protótipos

Cada protótipo foi feito olhando para o seu usuário, então o mesmo pedido aparece com formatos diferentes. Na produção vale ter **um modelo só** e cada tela ler o que precisa.

1. **Forma de pagamento tem três nomes.**
   - App do cliente e site: `pix`, `cartao` (na entrega) e `dinheiro`. O site ainda acrescenta cartão de crédito pago no site.
   - Painel: `pix`, `cartao` ("Cartão no app"), `dinheiro` e `cartao-entrega`.
   - Entregador: `app` (já pago), `cartao` e `dinheiro`.

   Sugestão: separar **como** paga (`pix`, `cartao_credito`, `cartao_debito`, `dinheiro`) de **onde** paga (`online` ou `na_entrega`) e do **estado** do pagamento (`pendente`, `pago`, `estornado`). O entregador só precisa saber quanto cobrar na porta.
2. **Pedido do cliente e pedido do painel.** O cliente vê `items` com troca e valor devolvido. O painel vê `lines` com corredor, marcado e em falta, mais o histórico. São o mesmo pedido: um modelo com itens que tenham corredor, quantidade separada, troca sugerida e troca aceita atende os dois.
3. **Item em falta.** O cliente recebe `pending` com a sugestão e um prazo em segundos. O painel guarda `substitute`. Os dois precisam do mesmo dado, com o prazo vindo do servidor. A regra de quando o prazo acaba está em aberto (pendência 1).
4. **Notificações.** O painel tem modelos por etapa com variáveis (`{nome}`, `{pedido}`, `{item}`, `{entregador}`, `{minutos}`, `{codigo}`, `{hora}`, `{motivo}`). O site mostra a caixa de avisos já preenchida. O texto final é montado no servidor a partir do modelo.

## O que cada produto precisa

### App do cliente e site

| Precisa | Para |
| --- | --- |
| Catálogo: produtos, categorias, ofertas, preço, preço antigo, preço por unidade, descrição, ficha | Home, busca, detalhe |
| Busca com sugestões que ignore acento | Busca |
| Cobertura e frete por CEP, horários livres por dia | Carrinho, finalizar compra |
| Validação de cupom (código, desconto, mínimo, validade) | Carrinho |
| Criar pedido e devolver o número | Finalizar compra |
| Gerar cobrança Pix (QR, código copia e cola, validade) e avisar quando pagar | Resultado do pedido |
| Pagamento com cartão pelo site, se a loja aprovar (pendência 2) | Finalizar compra do site |
| Pedidos da pessoa, com etapas e horários | Meus pedidos, acompanhar |
| Responder item em falta (aceitar troca ou tirar) | Acompanhar pedido |
| Chat com o separador | Acompanhar pedido |
| Posição do entregador e tempo estimado | Mapa |
| Entrar com código (enviar código, conferir, sessão) | Entrar, criar conta |
| Favoritos, pontos, extrato e troca de recompensa | Perfil, fidelidade |
| Planos mensais: assinar, pausar, retomar, cancelar, parcelas | Plano mensal |
| Formulário de contato | Site |

### App do entregador

| Precisa | Para |
| --- | --- |
| Oferta de rota com prazo para responder, aceitar, recusar, devolver com motivo | Nova rota, devolver |
| Paradas da rota, em ordem, com valor a cobrar e código de 4 números | Rota, parada |
| Registrar pagamento na porta e troco | Registrar pagamento |
| Confirmar entrega com código | Código de entrega |
| Registrar problema com motivo | Problema na entrega |
| Ganhos, metas, multas e contestação | Ganhos |
| Enviar a posição de tempos em tempos | Mapa do cliente e do despacho |

### Painel administrativo

| Precisa | Para |
| --- | --- |
| Pedidos com filtros, mudar status, cancelar com motivo | Pedidos |
| Fila de separação por prazo, marcar item, marcar falta, sugerir troca | Separação |
| Entregadores com estado (livre, em rota, pausa, pendente) e posição; rotas abertas; ocorrências | Despacho |
| Cadastro de produtos, categorias, estoque com ajuste e histórico, cupons | Catálogo |
| Clientes, planos, regras de pontos, recompensas, modelos de notificação | Relacionamento |
| Cadastro de entregadores, multas, contestações, avaliações, tarifas e metas | Entregadores |
| Modalidades de entrega, frete grátis, janelas de horário com capacidade | Entregas |
| Registro de auditoria de tudo que muda | Auditoria |
| Números de vendas, produtos, logística, pico e quebras, com exportação | Dashboard e Analytics |
| Perfil de acesso de quem está logado | Menu por perfil |

## Tempo real

Estas coisas acontecem sem a pessoa tocar em nada e precisam chegar sozinhas na tela (por push, websocket ou consulta periódica, decisão do time):

- Pix pago (cliente e site).
- Mudança de status do pedido (cliente, site, painel).
- Item em falta e resposta do cliente (cliente, site, separação).
- Nova mensagem no chat do pedido.
- Oferta de rota para o entregador e o fim do prazo para aceitar.
- Posição do entregador (cliente, site, despacho).
- Nova ocorrência na rua (despacho).

## Onde estão os tipos no protótipo

Para consultar os campos exatos que cada tela usa:

- `apps/cliente/data.ts`: `Product`, `Category`, `User`, `Order`, `OrderItem`, `Mode`, `Payment`, e as funções `validCpf`, `maskCpf`, `maskPhone`, `normalize`, `orderTotals`.
- `apps/entregador/data.ts`: `Courier`, `Route`, `Stop`, `Entry`, `Goal`, `Fine`, `Done`, `incidentTypes`.
- `apps/admin/data.ts`: `Role`, `Customer`, `AdminOrder`, `Line`, `Courier`, `OpenRoute`, `Incident`, `Stock`, `Move`, `Coupon`, `CatNode`, `Plan`, `Notice`, `Slot`, `Fine`, `Audit`, `rewards`, `loyaltyRules`.
- `apps/site/data.ts`: reaproveita os tipos do cliente e do painel e acrescenta `Notice` da caixa de avisos.
- `design-system/components/Order.tsx`: `OrderStatus`, a lista oficial de status.
