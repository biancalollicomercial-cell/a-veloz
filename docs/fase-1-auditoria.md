# A Veloz · Fase 1 · Auditoria e preparação

Data: 02/12/2026

Antes de desenhar qualquer pixel, fui atrás de quatro coisas: o inventário, o manual, as skills e o Figma. Este documento conta o que encontrei em cada uma, o que faltou e o que proponho fazer a seguir.

---

## 1. O que encontrei

### Ambiente e isolamento

O ambiente de trabalho estava vazio. Não existe nenhum código de produção aqui dentro: nem o `supermercado-online-web`, nem `ios/MercadoOnline`, nem `android/entregador`. Isso é bom para o isolamento, porque não há nada para quebrar.

Criei a pasta `AVELOZ-DESIGN/` do zero, separada de tudo. Nenhuma API, banco ou serviço real foi tocado, e o protótipo vai rodar só com dados fictícios.

Um aviso importante: este ambiente é temporário. Quando a sessão encerra, a máquina é descartada. Para não perder o trabalho, preciso de um repositório no GitHub para salvar o projeto (veja a seção 9).

### Inventário

Li as 12 páginas do PDF e copiei o arquivo para `docs/inventario-telas.pdf`. A conta fecha em 61 telas: 16 no app cliente, 13 no app entregador, 16 no site e 16 no administrador. O admin ainda cita Configurações e Ajuda, que existem no menu mas não têm tela.

### Manual da marca

O manual estava bloqueado pela rede deste ambiente. Liberei o endereço `manual-a-veloz.vercel.app` nas configurações e consegui ler as dez seções inteiras. Todo o texto bate com o briefing, e o manual trouxe alguns detalhes a mais que vão pesar nas decisões:

* **Tom de voz.** "Direto como o caixa rápido, gentil como o atendente que já sabe seu nome." O manual dá exemplos do que falar ("Arroz 5 kg por R$ 24,90. Só isso.") e do que evitar ("Imperdíveis ofertas exclusivas para você!!!"). Isso vira regra para todos os textos de interface.
* **Monograma.** Usar abaixo de 80 px; acima disso, sempre o logo completo.
* **Riscos de velocidade.** "Servem para fechar títulos, marcar preço e dar ritmo." É a deixa perfeita para o preço e para a barra de frete grátis.
* **Pintas.** Só como textura em áreas amarelas ou creme, nunca atrás de texto pequeno.
* **Guepardo.** Pode trocar a camiseta pelo avental da equipe. Nunca aparece em aviso técnico, de segurança ou legal.

### Ativos oficiais baixados

Todos vieram do próprio manual e estão em `assets/`.

| Pasta | Conteúdo |
|---|---|
| `logo/` | 4 versões em SVG vetorial: principal, reversa, branca e preta. Monograma AV em WebP branco com fundo transparente (531 × 324 px). |
| `mascote/` | As 18 poses oficiais em WebP transparente, entre 400 e 600 px: apresentando, aprovado, carrinho, cesta cheia, com a caixa, com carinho, confiante, confira no app, dica do app, entrega, espiando, estiloso, feliz da vida, joinha, orgulhoso, pensativo, pode confiar, sacolas. |
| `photography/` | 4 fotos de ambiente (atendente na prateleira, carrinho, celular com o logo, cliente saindo com a sacola) e 6 mockups 3D (fachada, caixas, cartões, cestas, mochila, sacolas). |

O que **não** existe:

* Fotos de produtos (arroz, café, frutas). O catálogo vai precisar delas.
* Monograma em SVG. O WebP serve para o ícone do app, mas para o favicon e tamanhos grandes o ideal é vetor.
* Arquivos de fonte locais. Exo 2 e Nunito Sans vêm do Google Fonts, e o Figma já tem as duas instaladas, incluindo o Black Italic.

### Figma

A conexão funciona. Criei o arquivo **AVELOZ — DESIGN SYSTEM & DIGITAL PRODUCTS** nos seus rascunhos:
https://www.figma.com/design/E3huNNsLnocFOUhHe8arzE

Ao tentar criar as sete páginas pedidas, o Figma recusou: **o plano Starter permite só 3 páginas por arquivo.** A operação foi desfeita inteira, então o arquivo está vazio, com uma página. Outro limite do Starter: não dá para publicar biblioteca, ou seja, componentes não podem ser compartilhados entre arquivos diferentes. Isso pede uma decisão sua (seção 9).

---

## 2. As cinco skills

| Skill | Situação | O que fiz |
|---|---|---|
| `refero-design` | **Lida por inteiro** | Arquivo original encontrado no plugin Refero. |
| `figma-use` | **Lida por inteiro** | Arquivo original do plugin oficial do Figma, mais as skills irmãs `figma-create-new-file` (já aplicada), `figma-generate-library` e `figma-generate-design` (carrego na Fase 2). |
| `tapa-de-ux` | **Não encontrada** | Procurei no disco inteiro e no catálogo de skills da sua conta. Nada. |
| `revenue-centric-design` | **Não encontrada** | Mesma busca, nenhum resultado. |
| `impeccable` | **Não encontrada** | Mesma busca, nenhum resultado. |

Não vou inventar o conteúdo dessas três. Para usá-las, preciso que você instale as skills na sua conta do Claude ou me envie os arquivos `SKILL.md` com as referências. Enquanto isso, sigo só com as duas que existem e deixo marcado onde cada uma entraria.

### O que as duas skills lidas dizem, de verdade

**refero-design** é um método que começa pela pesquisa. As regras que mais pesam aqui:

* Pesquisar antes de desenhar, em três camadas: *styles* para a direção visual, *screens* para padrões de tela e *flows* para jornadas.
* Não copiar uma referência e não fazer a média de várias. Escolher uma direção dominante e emprestar no máximo um ou dois detalhes.
* Antes de construir, registrar um "reference lock" (o que preservar, o que emprestar, o que rejeitar) e uma tabela de decisões onde cada escolha tem uma fonte.
* Respeitar o papel de cada token: cor de CTA fica só no CTA.
* Criar pelo menos um detalhe memorável.
* Validar o resultado renderizado contra a referência antes de entregar.
* Ela também alerta contra fundos creme e palavras em itálico como clichê de IA. No nosso caso, o creme e o itálico vêm do manual, então são decisão de marca, não modismo. Vou documentar isso na tabela de decisões.

**Limitação:** o servidor do Refero também estava bloqueado pela rede. Já liberei o endereço `api.refero.design`, mas a conexão só é refeita numa sessão nova, e o Refero pede login na conta. Sem ele, a própria skill orienta usar as referências internas que vêm no pacote (tipografia, cor, movimento, ícones, formulários, textos e checklist contra visual genérico). Por isso, as **referências visuais desta fase ainda não foram pesquisadas.** Prefiro dizer isso a listar apps que não consultei.

**figma-use** é o manual técnico para editar o Figma pela API. O que muda na prática:

* Inspecionar o arquivo antes de criar qualquer coisa e seguir as convenções que já existem.
* Montar tudo com Auto Layout, componentes com variantes e variáveis com escopo definido.
* Para telas visíveis, carregar junto a `figma-generate-design`; para biblioteca de componentes, a `figma-generate-library`.
* Construir de cima para baixo, em lotes que possam ser repetidos com segurança, e conferir com uma captura no fim de cada etapa.

### Como as cinco se encaixariam

| Skill | Onde entra | Status |
|---|---|---|
| refero-design | Direção visual, padrões de busca, carrinho e checkout, controle de qualidade visual | Ativa, sem o servidor de pesquisa por enquanto |
| figma-use | Arquivo, variáveis, componentes, telas e protótipo no Figma | Ativa |
| tapa-de-ux | Arquitetura de informação, navegação, acessibilidade | Aguardando arquivo |
| revenue-centric-design | Jornada de compra, ofertas, fidelidade, planos | Aguardando arquivo |
| impeccable | Acabamento visual | Aguardando arquivo |

---

## 3. Mapa dos fluxos

### App cliente

Abas: **Home · Categorias · Carrinho (com contador) · Pedidos · Perfil.**

```
Splash → Home
Home ─ busca com sugestões ─→ Busca ─→ Filtros (folha)
Home ─ chips de categoria ──→ grade filtrada
Categorias ─→ lista de produtos
qualquer produto ─→ Detalhe ─→ adiciona ao Carrinho
Carrinho ─→ Finalizar compra (folha)
         └ se não logado → Entrar (folha, código por e-mail ou telefone)
Finalizar ─→ Pedido confirmado / Pix (folha)
          ─→ "Acompanhar pedido" → Acompanhar pedido
Pedidos ─→ Acompanhar pedido (item em falta, troca, chat com o separador)
Push de pedido ─→ abre direto o Acompanhar pedido
Perfil ─→ Favoritos · Adicionar e-mail/telefone (folha) · Sair? (diálogo)
```

### App entregador

Abas: **Início · Rota · Ganhos · Histórico · Perfil.** A oferta de rota aparece por cima de qualquer aba.

```
Login (e-mail → código) → Início
Nova rota! (tela cheia, contagem regressiva) ─ Aceitar → Rota
                                              └ Recusar → volta
Rota (mapa + paradas) ─→ Parada ─→ Registrar pagamento (folha)
                                 ─→ Código de entrega (folha, 4 dígitos)
                                 ─→ Problema na entrega (folha)
Rota ─ "Não consigo fazer esta rota" → Devolver rota (diálogo, aviso de multa)
Ganhos (Extrato · Metas · Multas) ─→ Contestar multa (diálogo)
```

### Site

Cabeçalho com busca, sino de notificações e carrinho lateral. Rodapé comum.

```
Home → Busca de produtos → Produto → Carrinho lateral → Carrinho → Checkout → Resultado do pedido
Entrar → Minha conta → Pedido · Fidelidade · Plano mensal
Sobre · Contato · Institucional
/senha (site em manutenção, fora do fluxo normal)
```

### Administrador

Menu lateral com 16 itens filtrados pelo perfil (equipe, gerência, administrador). Sem login, mostra aviso com botão "Entrar" que leva ao login do site.

```
Operação do dia:   Dashboard · Pedidos · Separação · Despacho
Catálogo:          Produtos · Categorias · Estoque · Cupons
Relacionamento:    Clientes · Planos mensais · Fidelidade · Notificações
Logística:         Entregadores · Entregas
Controle:          Auditoria · Analytics
Só no menu:        Configurações · Ajuda
```

### Dependências entre produtos

Um pedido nasce no app ou no site, passa pela **Separação** e pelo **Despacho** no admin, vira oferta no **app do entregador**, e o status volta para o cliente em **Acompanhar pedido**. A mesma linha de etapas (pago → preparando → saiu → entregue) aparece nos quatro produtos, então ela precisa ser **um componente só**, com as mesmas cores e nomes em todo lugar. Item em falta é o outro fio que atravessa tudo: o separador marca no admin, o cliente decide no app ou no site.

---

## 4. Diagnóstico das 61 telas

### Divergências entre o briefing e o inventário

Não alterei nada. Só aponto para você decidir.

1. **Nome da marca.** O inventário escreve "Supermercado Aveloz" e "Aveloz Entregador". O manual escreve "A Veloz". Vou seguir o manual na interface, a menos que você diga o contrário.
2. **Slogan da Splash.** O inventário usa "Entrega rápida na sua porta". O conceito do manual é "Quem tem pressa encontra. Quem tem calma também." Proponho manter o texto do inventário na Splash e usar o conceito em pontos de marca (Sobre, Home do site).
3. **Expedição ou Despacho.** O briefing chama a tela 4 do admin de "Expedição", o código chama de "Despacho" (`/admin/despacho`). Vou usar "Despacho", que é o nome real.
4. **Ofertas na Home do app.** O briefing pede ofertas na Home. No código atual, a Home (`CatalogScreen`) tem destaque, busca, chips e grade de produtos, mas nenhuma seção de ofertas. Os dados existem (preço "De / por" e selo de economia aparecem no Detalhe). Como você pediu ofertas explicitamente, vou incluir, marcando como adição ao que existe hoje.

### Pontos de atrito que encontrei

**App cliente**

* A Home acumula muita função: destaque, busca com sugestões, chips, grade, contagem e filtro de preço. Sem uma hierarquia clara, vira uma vitrine embolada. É a tela que mais pede cuidado.
* Favoritos não tem aba nem atalho na Home. Fica escondido dentro do Perfil.
* O login só aparece no meio do checkout. Se o cliente montou um carrinho grande e descobre ali que precisa de código por e-mail, o risco de desistir é alto. O carrinho deveria avisar antes.
* Item em falta tem contagem regressiva para o cliente aceitar a troca. É um momento de tensão e precisa de notificação clara, não só um estado dentro da tela.
* "Sem conexão (valores estimados)" no carrinho pede um aviso que não assuste.

**App entregador**

* A oferta de rota tem tempo para responder. O ganho estimado e o botão Aceitar precisam estar ao alcance do polegar e legíveis sob sol.
* Parada concentra três ações (pagamento, código, problema). A ordem tem que seguir a sequência real da entrega.
* Os estados de GPS negado e "Reconectando" afetam a operação inteira e merecem aviso fixo, não só no Perfil.

**Site**

* "Faixa de números (KPIs)" na Home do cliente é incomum. Se forem números da loja (entregas feitas, bairros atendidos), funcionam como prova de confiança. Se forem métricas internas, não deveriam estar ali.
* Fidelidade e Planos ficam dentro de Minha conta. Quem não tem conta não descobre que existem.

**Admin**

* 16 itens no menu é muito para varrer com os olhos. Agrupar pelas seções que o próprio inventário usa (Operação, Catálogo, Relacionamento, Logística, Controle) resolve.
* Separação em tempo real e Despacho com mapa ao vivo são telas de uso contínuo. Densidade e leitura rápida valem mais que gráfico bonito.

### Cor e contraste

Calculei os contrastes para ir além dos pares do manual:

| Par | Contraste | Uso |
|---|---|---|
| Vermelho sobre creme | 5,03:1 | Passa para texto. Bom para preço em destaque. |
| Vinho sobre creme | 8,25:1 | Ótimo para títulos. |
| Terra sobre creme | 6,67:1 | Texto de apoio, como o manual pede. |
| Vinho sobre amarelo | 5,18:1 | Selo de oferta. |
| Amarelo sobre branco ou creme | até 1,79:1 | **Nunca usar como texto.** Só fundo, selo e risco. |
| Grafite sobre vermelho | 3,26:1 | Evitar. Usar branco. |

Um problema real: **o vermelho é a cor principal de ação e também a cor universal de erro.** Se os dois disputam o mesmo vermelho, o cliente não distingue "comprar" de "deu errado". E a paleta não tem cor para "entregue" ou "pago", que o inventário pede ("Status com cor própria"). Isso pede decisão sua (seção 9).

---

## 5. Oportunidades de melhoria

Separadas dos requisitos. Nenhuma entra sem sua aprovação.

1. **Aviso de login no carrinho.** Mostrar "Para finalizar, vamos confirmar seu e-mail ou telefone" antes do checkout, e não no meio dele.
2. **Atalho de Favoritos e "Comprar de novo" na Home.** Supermercado é recompra. Uma faixa com o que o cliente costuma levar encurta o caminho.
3. **Frete grátis com risco de velocidade.** A barra "Faltam R$ X" ganha os três riscos amarelos do logo quando completa. É o detalhe memorável que a refero-design pede, e vem direto do manual.
4. **Preço em Exo 2 itálico.** O manual usa preço gigante nas peças de encarte. Trazer isso para os cards dá identidade sem inventar nada.
5. **Linha de etapas única** para os quatro produtos (seção 3).
6. **Faixa de números do site** com dados que geram confiança (entregas no mesmo dia, bairros atendidos), se você confirmar o que esses números são.
7. **Fidelidade e Planos visíveis no site** para quem ainda não tem conta.
8. **Menu do admin agrupado** pelas cinco seções do inventário.
9. **Aviso fixo de GPS** no app do entregador sempre que a localização cair.

---

## 6. Arquitetura proposta

```
AVELOZ-DESIGN/
├── docs/                    inventário, auditoria, decisões
├── design-system/
│   ├── tokens/              cores, tipografia, espaços, raios, sombras, movimento (fonte única)
│   ├── components/          botões, campos, cards, folhas, etapas...
│   └── guidelines/          regras de uso, mascote por situação
├── apps/
│   ├── cliente/             protótipo iPhone
│   ├── entregador/
│   ├── site/
│   └── admin/
├── assets/                  logo, mascote, fotos, ícones (só oficiais)
└── package.json             workspace único
```

Um único projeto Next.js com TypeScript, Tailwind e Framer Motion, com uma rota para cada produto (`/cliente`, `/entregador`, `/site`, `/admin`). Os quatro usam o mesmo pacote de tokens e componentes. É mais simples de rodar (um comando só) e garante que um botão seja igual em todo lugar. Os apps mobile aparecem dentro de uma moldura de iPhone no navegador e também abrem em tela cheia no celular. Ícones: só Lucide.

Os tokens nascem num arquivo único e alimentam tanto o Tailwind quanto as variáveis do Figma, para que código e design nunca saiam de sincronia.

---

## 7. Proposta inicial do Design System

### Cores (papéis)

| Token | Valor | Papel |
|---|---|---|
| `brand.red` | #D00123 | Ação principal, cabeçalhos de marca |
| `brand.wine` | #8E131F | Títulos, confiança, estado pressionado do botão |
| `brand.yellow` | #FDB420 | Oferta, selo, riscos, destaque (nunca texto) |
| `brand.cream` | #FFF0D5 | Fundo de seções de marca |
| `brand.graphite` | #171313 | Texto principal |
| `brand.earth` | #65513F | Só logo e texto de apoio |
| `surface.base` | #FFFFFF | Fundo de telas de uso, para o creme não cansar em listas longas |

A proporção do manual (45% vermelho) é para peças de marca. Numa tela de compra, vermelho em 45% da área cansa e esconde o produto. Proponho que o vermelho domine os pontos de marca e ação (cabeçalho, botão, aba ativa) e que o branco e o creme carreguem as áreas de leitura. A proporção vale para a composição da marca, não para cada lista de produtos.

### Tipografia

| Nível | Fonte | Uso |
|---|---|---|
| Display 900 | Exo 2 Black Italic | Splash, hero, preço grande |
| Título 800 | Exo 2 ExtraBold Italic | Título de tela |
| Subtítulo 800 | Nunito Sans ExtraBold | Nome de produto, título de seção |
| Texto 400 | Nunito Sans Regular | Descrições, listas |
| Apoio 700 | Nunito Sans Bold, caixa alta | Selos, validade, rótulos |

Tamanho mínimo de 16 px para texto no celular e 44 × 44 pt para toque.

### Espaçamento, raios e movimento

* Espaços em múltiplos de 4: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.
* Raios: 8 em campos, 12 em botões, 16 em cards, 24 em folhas. O ícone do app segue os 30/128 do manual.
* Sombras discretas, quentes (tom grafite, não preto puro), em três níveis.
* Movimento: entradas de 180 a 240 ms, saídas mais curtas, curva de desaceleração. Respeita "reduzir movimento".
* O itálico da marca (cerca de 12°) vira o ângulo das faixas inclinadas e dos riscos.

### Guepardo por situação

| Situação | Pose |
|---|---|
| Boas-vindas, login | apresentando |
| Carrinho vazio | carrinho |
| Busca sem resultado | pensativo |
| Favoritos vazio | com carinho |
| Pedido confirmado | aprovado |
| Pedido saiu para entrega | entrega |
| Frete grátis atingido | joinha |
| Dica | dica do app |
| Nenhum pedido | espiando |

Fora de erro técnico, pagamento recusado, GPS negado, multa e textos legais, como o manual manda.

---

## 8. Plano das três primeiras telas

**Home**
Cabeçalho vermelho com logo reverso à esquerda e endereço de entrega. Busca logo abaixo, sempre visível. Chips de categoria com rolagem lateral. Um destaque "Compre online e receba em casa" com o guepardo. Uma faixa "Ofertas da semana" com preço "De / por" e selo amarelo. Grade de produtos com contagem e filtro de preço. Abas na base com contador no carrinho.

**Detalhe do produto**
Foto grande, nome, preço "De / por" com selo de economia, preço por unidade de medida, seletor de quantidade, favoritar, informações e descrição recolhíveis, "Você também pode gostar", e o botão "Adicionar" fixo na base com o total. Estados de carregando e erro.

**Carrinho**
Barra de frete grátis "Faltam R$ X", itens com quantidade e economia, cálculo de frete por CEP, cupom, resumo com total e economia, "Continuar comprando" e "Finalizar compra". Estados de vazio, frete grátis atingido e sem conexão.

**Navegação entre elas** com Framer Motion: produto voando para o carrinho, contador pulsando, quantidade com número que gira, folha subindo, barra de frete enchendo.

**No Figma**, as três telas em iPhone 15 (393 × 852), montadas com componentes e variáveis, ligadas no modo protótipo.

**Ordem:** tokens → componentes base → as três telas no código → as mesmas três no Figma → captura e comparação → entrega para sua validação.

---

## 9. Decisões que preciso de você

1. **Páginas do Figma.** O plano Starter só permite 3 páginas por arquivo. Opções:
   * Assinar o Professional e manter as 7 páginas como pedido. Recomendo esta.
   * Ficar no Starter e agrupar em 3 páginas: "00 · 01 Marca e Design System", "02 · 05 Produtos" (uma seção por produto) e "06 Protótipos".
2. **Cores de estado.** O vermelho já é a cor de ação. Proponho:
   * Erro em vermelho, sempre com ícone e mensagem escrita, para nunca depender só da cor.
   * Atenção em amarelo com texto grafite.
   * Informação em grafite.
   * Sucesso ("pago", "entregue") num verde funcional único, usado só em status. Ele não existe no manual, por isso pergunto.
3. **Fotos de produtos.** Não há fotos oficiais de catálogo. Opções: você me envia fotos; eu gero imagens seguindo as regras de fotografia do manual (luz quente, sem marcas falsas), marcadas como provisórias; ou uso espaços reservados com orientação de arte.
4. **As três skills que faltam.** Instalar `tapa-de-ux`, `revenue-centric-design` e `impeccable`, ou me enviar os arquivos.
5. **Repositório.** Me diga qual repositório do GitHub posso usar para salvar o projeto, ou se crio um novo.
6. **Refero.** Numa sessão nova o servidor já deve conectar, mas pede login na sua conta Refero.
