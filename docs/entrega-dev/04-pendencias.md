# Pendências com a loja

Decisões que mudam regra de negócio, dinheiro ou texto legal. O protótipo escolheu um caminho para poder mostrar a tela, mas **nenhum desses caminhos foi aprovado**. Antes de implementar a parte afetada, confirme com a loja e anote a resposta aqui.

| # | Pendência | O que o protótipo faz hoje | Afeta |
| --- | --- | --- | --- |
| 1 | O que acontece quando o cliente não responde ao item em falta | App e site: a troca sugerida segue no pedido. Painel: o item sai do pedido. Os dois não podem valer juntos. | App, site, painel |
| 2 | Cartão de crédito pago pelo site | O site oferece, com um formulário de mentira. O app só aceita cartão na entrega. Precisa de aprovação e de um meio de pagamento real. | Site |
| 3 | Pausar e cancelar o plano mensal pelo site | Pausa vale um mês. Ao cancelar, a cesta já paga continua de pé. | Site, painel |
| 4 | Troca de pontos | A recompensa entra sozinha no próximo pedido. | Site, app, painel |
| 5 | Entregador que recebe rota com outra em andamento | A nova entra como "Próxima rota". | Entregador, despacho |
| 6 | Prazo para contestar multa e prazo de resposta da loja | Aparece só um exemplo ("até sex, 04/12"). | Entregador, painel |
| 7 | Quem vê o quê em cada perfil do painel | Notificações e Auditoria só para administrador. Equipe não abre catálogo, planos, fidelidade, entregadores, entregas nem analytics. | Painel |
| 8 | Valores | Planos, regras de pontos, recompensas, tarifas por parada e por km, metas com bônus. Confirmar também frete (R$ 9,90 e R$ 6,90) e o mínimo para frete grátis (R$ 120). | Todos |
| 9 | Textos de exemplo | Sobre, depoimentos, páginas institucionais e jurídicas, faixa de números da home do site. | Site |
| 10 | Texto final sobre privacidade da localização do entregador | Texto provisório. | Entregador |
| 11 | O cliente pode cancelar o pedido sozinho? | Não há botão de cancelar no app nem no site. O pedido 4755 de exemplo diz que a cliente cancelou, então o fluxo existe na história, mas não na tela. | App, site |
| 12 | Fotos dos produtos | Ícone num fundo creme no lugar da foto, até a loja mandar as imagens. | App, site, painel |
| 13 | Quando o onboarding aparece de novo | Só no primeiro uso. Falta dizer se volta depois de atualizar o app. | App |
| 14 | Capa "Em breve" do site | Senha de teste no próprio código. Se for usada de verdade, a senha precisa ser conferida no servidor. | Site |

## Como responder

Basta escrever a decisão na coluna "O que o protótipo faz hoje" (ou abrir uma issue com o número da pendência). Se a resposta mudar alguma tela, o protótipo pode ser ajustado para servir de referência de novo.
