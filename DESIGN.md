---
name: A Veloz · Design System digital
description: Vermelho Veloz, guepardo e riscos de velocidade levados do manual da marca para app, site e painel.
colors:
  brand-red: "#D00123"
  brand-wine: "#8E131F"
  brand-yellow: "#FDB420"
  brand-cream: "#FFF0D5"
  brand-graphite: "#171313"
  brand-earth: "#65513F"
  white: "#FFFFFF"
  surface-sunken: "#FBF6EE"
  border-field: "#9A8774"
  border-divider: "#EADFCB"
  success: "#1E7A46"
  success-tint: "#E6F2EA"
  danger-tint: "#FBE6E9"
  warning-tint: "#FFF4D9"
typography:
  display:
    fontFamily: "Exo 2, sans-serif"
    fontSize: "40px"
    fontWeight: 900
    lineHeight: "40px"
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Exo 2, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: "32px"
    letterSpacing: "-0.005em"
  price:
    fontFamily: "Exo 2, sans-serif"
    fontSize: "22px"
    fontWeight: 900
    lineHeight: "24px"
  subtitle:
    fontFamily: "Nunito Sans, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: "26px"
  body:
    fontFamily: "Nunito Sans, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "25px"
  body-strong:
    fontFamily: "Nunito Sans, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: "25px"
  callout:
    fontFamily: "Nunito Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "21px"
  support:
    fontFamily: "Nunito Sans, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: "18px"
    letterSpacing: "0.04em"
  caption:
    fontFamily: "Nunito Sans, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
components:
  button-primary:
    backgroundColor: "{colors.brand-red}"
    textColor: "{colors.white}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    height: "52px"
    padding: "0 24px"
  button-primary-pressed:
    backgroundColor: "{colors.brand-wine}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.brand-graphite}"
    rounded: "{rounded.md}"
    height: "44px"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.brand-graphite}"
    rounded: "{rounded.pill}"
    height: "36px"
    padding: "0 16px"
  chip-selected:
    backgroundColor: "{colors.brand-wine}"
    textColor: "{colors.white}"
  savings-badge:
    backgroundColor: "{colors.brand-yellow}"
    textColor: "{colors.brand-graphite}"
    typography: "{typography.support}"
    rounded: "{rounded.sm}"
    height: "24px"
  product-photo-placeholder:
    backgroundColor: "{colors.brand-cream}"
    rounded: "{rounded.md}"
  toast:
    backgroundColor: "{colors.brand-graphite}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
  tab-active:
    backgroundColor: "{colors.danger-tint}"
    textColor: "{colors.brand-red}"
---

## Overview

O supermercado do bairro que entrega rápido. A interface pega as peças do manual oficial (vermelho, vinho, creme, amarelo, o guepardo e os riscos que saem do "z" do logo) e as coloca a serviço de uma compra de mercado que precisa ser curta. Telas de uso ficam em fundo branco; a marca aparece forte no cabeçalho vermelho, nos blocos creme de destaque e nos preços em Exo 2 itálica. Desde a rodada de animações, a marca aparece forte também nos cabeçalhos vermelhos das abas, no carrossel de promoções, no onboarding e nas telas de entrar e criar conta. O guepardo e os riscos amarelos acompanham cada momento importante (abrir o app, adicionar ao carrinho, pagar, receber).

Fonte única dos valores: `design-system/tokens/tokens.json`. O `npm run tokens` gera o CSS do Tailwind, e as mesmas variáveis existem no Figma (coleções Primitivos, Cor e Espaço e raio).

## Colors

- **Vermelho Veloz `#D00123`**: ação principal, cabeçalho da Home, aba ativa, erro (sempre com ícone). Texto branco sobre ele: 5,66:1.
- **Vinho `#8E131F`**: títulos de marca sobre creme (8,25:1), estado pressionado e selecionado, anel de foco.
- **Amarelo `#FDB420`**: selo de economia, riscos de velocidade, atenção. Nunca é cor de texto (no máximo 1,79:1 sobre claro).
- **Creme `#FFF0D5`**: blocos de marca e espaço reservado das fotos de produto.
- **Grafite `#171313`**: texto principal e toast.
- **Terra `#65513F`**: só logo e texto de apoio (7,49:1 no branco).
- **Funcionais aprovadas**: verde `#1E7A46` para sucesso e economia, borda de campo `#9A8774` (3,45:1), divisor `#EADFCB` (decorativo, nunca a única pista), fundos claros de aviso.

Uma cor de estado tem um só significado. Vermelho de marca e vermelho de erro são a mesma tinta, então erro sempre leva ícone e texto.

## Typography

Exo 2 Black Itálica para display, título e preço, com números tabulares. Nunito Sans para todo o resto. Corpo de 17 px no iPhone (o Body do iOS) e campos com 17 px para o Safari não dar zoom. Apoio em 13 px negrito com 4% de espaçamento para selos curtos. Nada de rótulo pequeno acima de título.

## Layout

Régua de 4 px. Margem lateral de 16 px no celular. Área de toque mínima de 44 × 44. Moldura de referência: iPhone 15, 393 × 852, com áreas seguras de 59 px no topo e 34 px embaixo; em aparelho real elas vêm de `env(safe-area-inset-*)`. Barras fixas de compra ficam acima da barra de abas. Grade de produtos em duas colunas com 12 px entre elas; trilhos horizontais com cards de 148 px.

## Elevation & Depth

Três sombras, todas com deslocamento e desfoque suave em grafite: Sombra 1 para card e campo de busca, Sombra 2 para botão flutuante e toast, Sombra 3 (para cima) para barras fixas e folhas. Desfoque de fundo só nas barras fixas, como o material do iOS.

## Shapes

Raio 8 para controles pequenos e selos, 12 para botões, campos, cards e avisos, 16 e 24 para blocos maiores, pílula para chips, contadores e abas. Os riscos de velocidade inclinam no ângulo do itálico do logo.

## Components

- **Botão**: Primário, Secundário, Fantasma e Perigo, em 52, 44 e 36 de altura. Uma ação primária por tela. Carregando troca o texto e mantém a largura.
- **Card de produto**: preço primeiro, nome em até duas linhas, unidade e preço por quilo. O botão + vira contador vermelho sem sair da lista.
- **Contador de quantidade**: com 1 unidade o botão da esquerda vira lixeira; remover mostra toast com Desfazer.
- **Selo de economia**: amarelo com texto grafite, em percentual no card e em reais no detalhe.
- **Progresso do frete grátis**: o momento memorável do carrinho. Ao atingir R$ 120, o guepardo de joinha entra com os riscos e a barra fica verde.
- **Aviso**: Informação, Sucesso, Atenção, Erro e Sem conexão, sempre com ícone e título.
- **Barra de abas**: cinco lugares (Home, Categorias, Carrinho, Pedidos, Perfil). Aba ativa com cor, fundo, traço mais grosso e negrito.
- **Foto do produto**: enquanto as fotos oficiais não chegam, creme com o ícone da categoria em terra. Nunca imagem genérica fingindo ser o produto.
- **Mascote**: 18 poses oficiais, só em acolhimento e celebração (vazio, sucesso, boas-vindas).

- **Carrossel de promoções**: passa sozinho a cada 4,5 s, arrasta com o dedo, para ao tocar ou focar e tem botão de pausa. Barra de progresso em cima de cada página.
- **Faixa de avisos**: grafite, texto branco e riscos amarelos separando os avisos, correndo sem parar.
- **Mapa da rota**: bairro ilustrado, loja e casa marcadas, caminho feito em vinho e o guepardo de moto andando. A moto é uma montagem provisória (pose oficial "entrega" sobre uma motinha desenhada) até existir a ilustração oficial.

Movimento: 160 ms para toque, 220 ms para entrada, 320 ms para troca de tela, todos em `cubic-bezier(0.22, 1, 0.36, 1)`. Abas deslizam para o lado da aba escolhida; listas entram em sequência; o carrinho pula com uma rajada de riscos quando recebe um item; o guepardo balança devagar nas telas vazias e de comemoração. Com "reduzir movimento", tudo que é decorativo para e o carrossel não passa sozinho.

## Do's and Don'ts

- Faça: mostrar o desconto e o total economizado no carrinho; frete e taxas antes do botão de finalizar.
- Faça: rótulo sempre visível acima do campo; erro que diz como resolver.
- Faça: estados de carregando, vazio, erro e sem conexão em toda tela.
- Não faça: texto amarelo, logo abaixo de 120 px (use o monograma AV abaixo de 80 px), movimento automático sem jeito de pausar.
- Não faça: guepardo em aviso técnico, de segurança ou jurídico.
- Não faça: gradiente em texto, barra colorida de um lado só, sombra dura sem desfoque.
- Não faça: zero no lugar de dado ausente; use "—".
