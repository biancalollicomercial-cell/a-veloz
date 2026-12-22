# Design system

Tudo nasce de um arquivo só: `design-system/tokens/tokens.json`. O script `npm run tokens` transforma esse arquivo em três saídas, sempre iguais entre si:

| Plataforma | Arquivo | Como usar |
| --- | --- | --- |
| Web (Tailwind 4) | `design-system/tokens/tokens.css` | Importe no CSS global. As classes viram `bg-brand-red`, `text-text-secondary`, `rounded-md`, `shadow-2` e assim por diante. |
| iOS (SwiftUI) | `design-system/tokens/ios/AvelozTokens.swift` | `AvelozColor.brandRed`, `AvelozType.title`, `AvelozSpace.s4`, `AvelozRadius.md`, `AvelozMotion.ease`. |
| Android (Compose) | `design-system/tokens/android/AvelozTokens.kt` | `AvelozColors.BrandRed`, `AvelozTypography().title`, `AvelozSpace.S4`, `AvelozRadius.Md`, `AvelozMotion.Ease`. |

Os arquivos Swift e Kotlin foram gerados mas não compilados aqui, porque o protótipo não tem projeto nativo. Confira o nome do pacote (`br.com.aveloz.designsystem`) e ajuste ao do projeto.

## Cores

As cores de marca vêm do manual oficial. As funcionais (sucesso, erro, aviso) foram aprovadas em 02/12/2026.

| Papel | Valor | Uso |
| --- | --- | --- |
| `brand.red` | #D00123 | Ação principal, faixa do topo, carrinho. |
| `brand.wine` | #8E131F | Seleção, foco, etapas feitas. |
| `brand.yellow` | #FDB420 | Destaque, selo de oferta, aviso. Nunca como texto sobre branco. |
| `brand.cream` / `surface.brand` | #FFF0D5 | Fundo de destaque, item selecionado. |
| `surface.sunken` | #FBF6EE | Fundo das páginas. |
| `text.primary` | #171313 | Texto principal. |
| `text.secondary` | #65513F | Texto de apoio. |
| `border.field` | #9A8774 | Borda de campo (contraste 3:1 com o branco). |
| `border.divider` | #EADFCB | Linhas divisórias, nunca para campo. |
| `status.success` / `danger` / `warning` | #1E7A46 / #D00123 / #FDB420 | Sempre com ícone e texto, nunca só a cor. |

## Tipografia

Exo 2 itálico para títulos e preços, Nunito Sans para o resto. As duas estão em `@fontsource` no protótipo. Nos apps nativos, inclua os arquivos `Exo2-BlackItalic`, `Exo2-ExtraBoldItalic`, `NunitoSans-Regular`, `NunitoSans-SemiBold`, `NunitoSans-Bold` e `NunitoSans-ExtraBold`.

| Estilo | Tamanho / linha | Peso | Onde |
| --- | --- | --- | --- |
| display | 40 / 40 | 900 itálico | Splash, preço grande |
| title | 28 / 32 | 800 itálico | Título de tela |
| price | 22 / 24 | 900 itálico | Preço em card |
| subtitle | 20 / 26 | 800 | Título de seção |
| body | 17 / 25 | 400 | Texto |
| bodyStrong | 17 / 25 | 700 | Botão, rótulo de ação |
| callout | 15 / 21 | 600 | Nome de produto em card |
| support | 13 / 18 | 700 | Selos e rótulos curtos |
| caption | 13 / 18 | 400 | Preço por unidade, De/por |

No iOS os estilos acompanham o Dynamic Type (`relativeTo:`). Teste as telas principais com a fonte no maior tamanho.

## Espaço, raio, sombra e movimento

- Espaço em passos de 4: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.
- Raio: 8 (campo, chip pequeno), 12 (card, botão), 16 (card grande), 24 (folha, modal), pílula.
- Sombras: `shadow.1` para card parado, `shadow.2` para card em destaque, `shadow.3` para folha que sobe de baixo.
- Movimento: 160 ms (toque), 220 ms (troca de estado), 320 ms (troca de tela), sempre com a curva `cubic-bezier(0.22, 1, 0.36, 1)`. Quem pede menos movimento no sistema não vê animação decorativa (o protótipo já respeita isso).
- Área de toque mínima: 44 pontos.
- Quebras de tela: 393 (celular), 768 (tablet), 1280 (computador), 1440 (largo).

## Componentes

Os componentes estão em `design-system/components/` e são exportados por `index.ts`. A tabela diz o que cada um faz e o que não pode mudar quando for refeito em outra plataforma.

| Componente | O que é | Regra que não muda |
| --- | --- | --- |
| `Button`, `IconButton` | Botão em cinco tipos (primário, secundário, fantasma, perigo, sobre a marca) e três tamanhos | Mostra carregando no próprio botão com texto ("Enviando pedido…"). Nunca desabilita sem dizer por quê. |
| `QuantityStepper` | Contador de quantidade | Em 1, o botão de menos vira lixeira. O nome do produto entra no rótulo de acessibilidade. |
| `Price`, `SavingsBadge` | Preço com "De/por" e selo de desconto | Preço antigo riscado e lido como "de", nunca só tachado. |
| `ProductCard`, `ProductImage` | Card de produto e espaço da foto | Sem fotos por enquanto: a imagem é um ícone num fundo creme, de propósito. |
| `FreeShippingProgress` | Barra de quanto falta para o frete grátis | Mostra o valor que falta em texto, não só a barra. |
| `Banner` | Aviso em cinco tons | Ícone e título sempre. Pode ter uma ação. |
| `Toast` | Mensagem rápida no rodapé | Some sozinha, é anunciada para leitor de tela e não carrega ação importante. |
| `Sheet`, `Dialog` | Folha que sobe de baixo e diálogo de confirmação | Fecha com Esc e com toque fora. No diálogo, o foco começa em "Cancelar" para evitar confirmação sem querer. |
| `OptionCard`, `OtpInput`, `Switch`, `Segmented`, `TextField` | Campos e escolhas | Erro em texto embaixo do campo, ligado por `aria-describedby`. Código de 6 números aceita colar. |
| `StatusBadge`, `OrderSteps`, `DeliveryTrack` | Status e etapas do pedido | Cada status tem cor, ícone e nome. Nunca só cor. |
| `RouteMap` | Mapa ilustrado com o guepardo de moto | No protótipo é um desenho. Na produção vira o mapa real, mantendo os pinos e o rótulo de tempo. |
| `EmptyState`, `Skeleton` | Vazio e carregando | Todo vazio explica o que fazer em seguida. Carregando usa o desenho da tela, não um giro solto. |
| `Logo`, `Mascot` | Marca | Guepardo nunca aparece em aviso técnico, de segurança ou legal. |
| `SpeedStripes`, `Reveal`, `Float`, `SpeedBurst`, `Marquee`, `CountUp`, `Countdown` | Elementos de marca e movimento | Decorativos. Desligam com "reduzir movimento". |
| `Desk` (Modal, Table, Tabs, Card, StatTile, PageHeader…) | Peças do painel administrativo | Tabelas com cabeçalho real (`th`). Se a produção ordenar colunas, anuncie a ordem com `aria-sort`. |
| `Charts` (ColumnChart, BarList, Heatmap, MiniTable) | Gráficos do painel | Todo gráfico tem "Ver tabela" com os mesmos números. Uma só escala por gráfico. |

## Acessibilidade que já está no protótipo e deve continuar

- Contraste AA em texto e 3:1 em bordas de campo.
- Foco visível em vinho (`border.focus`) em tudo que é clicável.
- Link "Pular para o conteúdo" no site. O painel ainda não tem: vale incluir na produção.
- Estados de carregamento e mudanças de carrinho anunciados com `aria-live`.
- Formulários com rótulo visível e erro em texto. No checkout e no contato do site o foco (ou a rolagem) vai até o primeiro campo com erro; leve isso para todos os formulários.
