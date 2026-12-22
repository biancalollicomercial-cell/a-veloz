# Checklist de aceite

Use esta lista antes de dizer que uma tela está pronta. Ela vale para os quatro produtos.

## Visual

- [ ] Cores, tipos, espaços, raios e sombras vêm dos tokens (`tokens.css`, `AvelozTokens.swift` ou `AvelozTokens.kt`), sem valor solto no código.
- [ ] A tela bate com o protótipo e com a imagem em `docs/telas/`, no celular e no computador quando for o caso.
- [ ] Títulos e preços em Exo 2 itálico; o resto em Nunito Sans.
- [ ] Guepardo só em momentos de marca (vazio, sucesso, boas-vindas), nunca em aviso técnico, de segurança ou legal.

## Estados

- [ ] Carregando usa o desenho da tela (skeleton).
- [ ] Vazio explica o que fazer e tem uma ação.
- [ ] Erro de envio mantém o que foi digitado e oferece "Tentar de novo".
- [ ] Sem conexão aparece como aviso, sem apagar o conteúdo que já estava na tela.
- [ ] Todos os estados listados para a tela em [02-telas-e-regras.md](02-telas-e-regras.md) existem.

## Textos

- [ ] Os textos foram copiados do protótipo, sem reescrever.
- [ ] Mensagens de erro dizem o que fazer ("Digite os 11 números do CPF"), não só que deu errado.
- [ ] Nada de dado fictício (Marina, Rafael, códigos de teste, cupom VELOZ10) chegou na versão final.

## Acessibilidade

- [ ] Contraste AA no texto e 3:1 nas bordas de campo.
- [ ] Área de toque de pelo menos 44 pontos.
- [ ] Tudo que é clicável recebe foco visível pelo teclado (web) e tem rótulo para leitor de tela (VoiceOver e TalkBack).
- [ ] Status e erros nunca dependem só de cor: sempre ícone e texto.
- [ ] Com "reduzir movimento" ligado, as animações decorativas param.
- [ ] No iOS, a tela continua legível com a maior fonte do Dynamic Type.

## Regras

- [ ] As regras de frete, status, Pix, pontos e CPF seguem a seção "Regras que valem para todos".
- [ ] Nenhuma pendência aberta em [04-pendencias.md](04-pendencias.md) foi implementada por conta própria.
- [ ] Toda ação do painel que muda dado aparece na auditoria.
