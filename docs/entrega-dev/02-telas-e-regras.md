# Telas e regras

São quatro produtos e 61 telas. Para cada uma: onde ver, que estados ela tem e as regras de comportamento que o protótipo já resolve. Quando uma regra ainda não foi confirmada pela loja, ela aponta para [04-pendencias.md](04-pendencias.md).

Os quatro produtos usam o mesmo mundo de exemplo: a cliente Marina Lopes, o entregador Rafael Souza, a gerente Paula e os pedidos 4827 (com item em falta) e 4829 (saiu para entrega). Isso ajuda a testar um fluxo de ponta a ponta entre os produtos.

## Regras que valem para todos

- **Frete:** entrega rápida R$ 9,90 (até 1 hora), agendada R$ 6,90, retirada na loja grátis. Acima de R$ 120 em produtos, o frete é grátis.
- **Status do pedido**, nessa ordem: aguardando pagamento, pago, preparando, saiu para entrega (ou pronto para retirar), entregue. Cancelado pode acontecer antes de entregue. O nome, a cor e o ícone de cada um estão em `StatusBadge`.
- **Pix** só libera a separação depois de pago. O código vale 30 minutos.
- **Item em falta:** o separador sugere uma troca e o cliente aceita ou tira o item. O valor de um item tirado volta para o cliente. O que acontece sem resposta ainda está em aberto (pendência 1).
- **Pontos:** 1 ponto por real, para pedidos a partir de R$ 30, válidos por 12 meses. Pedido cancelado tira os pontos que deu.
- **Entrar** é sem senha: e-mail ou celular, depois um código de 6 números.
- **CPF** é validado pelo dígito verificador, no próprio aparelho, antes de enviar.
- **Todo** estado vazio diz o que fazer em seguida. **Todo** erro de envio mantém o que a pessoa digitou e oferece "Tentar de novo".

## App do cliente (16 telas, iOS e Android)

Protótipo em `/cliente`. Imagens em `docs/telas/*.png`.

| # | Tela | Estados | Regras |
| --- | --- | --- | --- |
| 1 | Splash | Abrindo | Logo e guepardo, sem bloqueio maior que o carregamento real. |
| novo | Onboarding | Três passos, pular | Pensado para o primeiro uso (confirmar quando reaparece). |
| 2 | Home | Com ofertas, carregando, sem conexão (aviso global) | Ofertas, categorias, faixa de frete grátis. |
| 3 | Categorias | Lista, carregando | Toque abre a busca já filtrada. |
| 4 | Busca | Sugestões, buscas recentes, resultado, nada encontrado | Busca ignora acento e maiúscula. |
| 5 | Filtros da busca | Com filtros, limpar | Mostra quantos produtos sobram antes de aplicar. |
| 6 | Detalhe do produto | Normal, oferta, favorito | Botão "Adicionar" mostra o total na hora. |
| 7 | Carrinho | Com itens, vazio, cupom válido e inválido | Barra de frete grátis com o valor que falta. Contador em 1 vira lixeira. |
| 8 | Finalizar compra | Carregando horários, sem CEP atendido, sem horários, CPF inválido | Agendada exige horário. CPF obrigatório (vai na nota). Escolha do que fazer se faltar item. |
| 9 | Pedido confirmado / Pix | Pix esperando, pago, Pix fora do ar | Copiar código, contagem de 30 minutos, opção de pagar na entrega se o Pix cair. |
| 10 | Meus pedidos | Com pedidos, vazio, filtros | Filtros: todos, em andamento, entregues, cancelados. |
| 11 | Acompanhar pedido | Cada status, item em falta, cancelado | Mapa com o entregador quando saiu. Chat com o separador fecha quando o pedido sai da loja. |
| 12 | Perfil | Conectado, sem login | |
| 13 | Favoritos | Com itens, vazio | |
| 14 | Entrar | E-mail ou celular, código, código errado, reenviar em 30 s | |
| novo | Criar conta | Nome e contato | |
| 15 | Adicionar e-mail ou telefone | Campo, erro | |
| 16 | Sair da conta | Diálogo de confirmação | O carrinho continua no aparelho. |

## App do entregador (13 telas, iOS e Android)

Protótipo em `/entregador`. Imagens em `docs/telas/entregador/`.

| # | Tela | Estados | Regras |
| --- | --- | --- | --- |
| 1 | Login | Formulário, código, erro | Mesmo código de 6 números. |
| 2 | Início | Livre, em rota, sem GPS, sem conexão | Aviso de GPS e conexão fica preso acima das abas em qualquer tela. |
| 3 | Nova rota! | Oferta com 30 s | Nos últimos 10 segundos o relógio fica amarelo e pulsa. Aceitar e Recusar ficam embaixo, perto do polegar. |
| 4 | Rota | Paradas em ordem, mapa | |
| 5 | Devolver rota | Motivo e aviso de possível multa | O botão só libera com o motivo escrito. |
| 6 | Parada | Endereço, observação, ligar, abrir no mapa | Ações na ordem real: cobrar (se for dinheiro ou cartão), confirmar com código, ou registrar problema. |
| 7 | Registrar pagamento | Dinheiro com troco, cartão | Não deixa seguir com valor menor que o total. Calcula o troco. |
| 8 | Código de entrega | 4 números, código errado | |
| 9 | Problema na entrega | Cliente ausente, endereço não encontrado, cliente recusou, produto avariado, acidente, outro | Motivo obrigatório, texto opcional. |
| 10 | Ganhos | Extrato, metas, multas | |
| 11 | Contestar multa | Texto da contestação, enviada | Prazo ainda em aberto (pendência 6). |
| 12 | Histórico | Lista do dia | |
| 13 | Perfil | Dados, veículo, sair | |

## Painel administrativo (16 páginas, web)

Protótipo em `/admin`. Imagens em `docs/telas/admin/`. O menu muda por perfil: equipe, gerência e administrador (pendência 7).

| # | Página | Estados | Regras |
| --- | --- | --- | --- |
| 1 | Dashboard | Dia normal | Todo gráfico tem "Ver tabela". |
| 2 | Pedidos | Lista, detalhe, vazio, carregando, busca sem resultado | Avança status um passo por vez. Cancelar exige motivo e fica na auditoria. |
| 3 | Separação | Fila por prazo, checklist por corredor, item em falta, fila vazia | Troca sugerida vai para o cliente responder. |
| 4 | Despacho | Mapa ao vivo, rotas abertas, ocorrências | A lista para atribuir mostra primeiro quem está livre. Cadastro pendente não aparece. |
| 5 | Produtos | Lista, editar, vazio, carregando | Preço promocional não pode ser maior que o preço normal. |
| 6 | Categorias | Árvore, nova categoria | |
| 7 | Estoque | Saldo, abaixo do mínimo, histórico | Ajuste exige motivo. |
| 8 | Cupons | Lista, novo cupom | Código não pode repetir. |
| 9 | Clientes | Lista, busca por telefone, ficha | |
| 10 | Planos mensais | Planos e assinantes | |
| 11 | Fidelidade | Regras, recompensas, extrato | |
| 12 | Notificações | Modelo por etapa com prévia | Variáveis como `{nome}` e `{pedido}` aparecem preenchidas na prévia. |
| 13 | Entregadores | Lista, cadastro, multas, contestação, avaliações, tarifas | |
| 14 | Entregas | Modalidades, frete grátis, janelas | Janela não pode encostar em outra. |
| 15 | Auditoria | Tudo o que mudou | Toda ação do painel entra aqui com quem fez e quando. |
| 16 | Analytics | Vendas, produtos, logística, pico, quebras | Exporta planilha. |

## Site (16 telas, web, do celular ao computador)

Protótipo em `/site`. Imagens em `docs/telas/site/`, incluindo `celular.png`.

| # | Tela | Rota | Estados | Regras |
| --- | --- | --- | --- | --- |
| 1 | Home | `/site` | Normal | Ofertas, categorias, plano mensal, perguntas frequentes. |
| 2 | Busca | `/site/produtos/busca` | Resultados, carregando, nada encontrado | Filtros na URL (`q`, `cat`, `ofertas`), então dá para compartilhar o link. |
| 3 | Produto | `/site/produtos/[id]` | Normal, não encontrado | Adicionar abre o carrinho lateral. |
| 4 | Carrinho lateral | em todas | Com itens, vazio | Fecha com Esc. |
| 5 | Carrinho | `/site/carrinho` | Com itens, carregando, vazio | Frete por CEP com aviso de área sem entrega. Cupom. |
| 6 | Finalizar compra | `/site/checkout` | Sem login, carrinho vazio, erros de campo, falha no envio | Os mesmos campos do app, mais cartão de crédito pelo site (pendência 2). |
| 7 | Resultado do pedido | mesma rota | Pix esperando, Pix pago, cartão confirmado, Pix vencido | Pix vencido oferece gerar outro ou pagar na entrega. |
| 8 | Entrar | `/site/conta/entrar` | E-mail ou celular, código, erros | Volta para onde a pessoa estava (por exemplo, o checkout). |
| 9 | Minha conta | `/site/conta` | Com pedidos, carregando, sem pedidos, sem login | |
| 10 | Acompanhar pedido | `/site/conta/pedidos/[id]` | Cada status, item em falta, cancelado | Chat com o separador ao lado. |
| 11 | Pontos | `/site/conta/fidelidade` | Saldo, trocar, extrato | Troca pede confirmação e desconta na hora. |
| 12 | Plano mensal | `/site/conta/planos` | Escolher, assinar, ativo, pausado | Pausar e cancelar pedem confirmação (pendência 3). |
| 13 | Sobre | `/site/sobre` | | Textos de exemplo (pendência 9). |
| 14 | Contato | `/site/contato` | Erros, enviado, falha | |
| 15 | Institucional | `/site/institucional` | Índice que acompanha a rolagem | Âncoras como `#privacidade` e `#troca`. |
| 16 | Em breve | `/site/senha` | Senha errada, liberado | Capa antes do lançamento. A senha real não pode ficar no código do navegador. |
