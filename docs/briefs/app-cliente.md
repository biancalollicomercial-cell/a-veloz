# Surface brief · App cliente (Home, Detalhe do produto, Carrinho)

Modo: **Operate**. Construção guiada por código (code-led), sem comps gerados. Mundo visual: herdado do manual oficial da A Veloz, não inventado.

Público e tarefa: cliente no iPhone, achando produtos, conferindo preço e fechando o carrinho. Estados que pesam: busca sem resultado, carregando, erro, carrinho vazio, frete grátis atingido, sem conexão.

## Direction contract

**THESIS.** O preço é o herói, e a velocidade aparece como sinal, não como enfeite. Recusa a vitrine de supermercado genérica, com banners empilhados e selos gritando em toda parte.

**OWN-WORLD.** Cabeçalho vermelho com o logo branco, telas de uso em branco, creme só em blocos de marca e espaços de foto. Preços em Exo 2 Black Itálico, todo o resto em Nunito Sans. Os três riscos amarelos do "z" do logo são o único recurso gráfico do app: marcam o preço no detalhe, fecham o destaque da Home e acendem quando o frete grátis é atingido. Selos em amarelo com texto grafite. Botões cheios em vermelho, pressionado em vinho.

**STORY.** A cliente abre o app, busca ou toca uma categoria, vê preço e economia de relance, adiciona com um toque sem sair da lista, ajusta a quantidade no carrinho, vê quanto falta para o frete grátis e segue para finalizar.

**FIRST VIEWPORT.** Home no iPhone 15 (393 × 852): cabeçalho vermelho com logo (128 px) e endereço; busca branca de 48 px ocupando a largura; chips de categoria; bloco "Compre online e receba em casa" em creme com o guepardo da entrega e os riscos; início das ofertas da semana. Ação principal: o botão de adicionar em cada card, e a aba Carrinho com contador.

**FORM.** Lista de compra nativa de iPhone (abas, pilha de navegação, folhas), primeira da lista ordenada. seed: none (pinned) · "Identidade visual fiel à A Veloz", "Crie as telas para iPhone primeiro".

**FINISH.** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Momento memorável

Quando o carrinho atinge o frete grátis, a barra se completa e os três riscos amarelos entram correndo, com o guepardo de joinha.

## Decisões e fontes

| Decisão | Fonte | Papel preservado | Por quê |
|---|---|---|---|
| Vermelho como cor de ação e cabeçalho | Manual (vermelho é energia e reconhecimento) | CTA e marca | Maior presença da marca sem colorir o conteúdo |
| Branco nas telas de uso, creme só em blocos de marca | tapa-de-ux (cor de destaque, 60-30-10), impeccable Operate (Restrained) | Creme como conforto visual | 45% de vermelho numa lista cansa e esconde o produto |
| Exo 2 só em títulos e preços | Manual (tipografia), impeccable Operate (sem fonte display em rótulos) | Exo para títulos | Preço grande é linguagem do encarte do manual |
| Nunito Sans no lugar da SF Pro | Manual prevalece (impeccable: "the brief wins"; tapa-de-ux: design system antes das regras) | Fonte de texto da marca | Conflito registrado: iOS recomenda SF Pro |
| Riscos de velocidade como recurso único | Manual (um recurso por peça; riscos marcam preço) | Riscos sempre amarelos e no ângulo do itálico | Detalhe memorável vindo da marca |
| Verde só para status | Aprovado pela cliente em 02/12/2026 | Sucesso, economia, frete grátis | Vermelho já é ação; tapa-de-ux pede cor de estado com um significado só |
| Erro em vermelho sempre com ícone e texto | tapa-de-ux (nada só por cor; marca vermelha) | Erro | Não confundir com ação |
| Espaço reservado honesto no lugar de foto | Decisão da cliente; tapa-de-ux (dado que falta não é zero) | Proporção 1:1 mantida | Fotos chegam depois |
| Corpo em 17 px, toque mínimo de 44 | tapa-de-ux (tamanho de leitura, área de toque), impeccable iOS | | Leitura no iPhone |
| Quantidade direto no card, sem abrir o produto | revenue-centric-design (cortar carga cognitiva) | | Recompra rápida |
| Economia mostrada no item e no resumo | revenue-centric-design (mostrar desconto no carrinho) | Verde de sucesso | Ancoragem a favor da cliente |
| Sem taxa surpresa: frete visível antes do checkout | revenue-centric-design (custos tardios = 49% dos abandonos) | | Calcular frete no carrinho |
| Remover item com "Desfazer" | tapa-de-ux (apagar: desfazer na rotina) | | Sem diálogo a cada item |
