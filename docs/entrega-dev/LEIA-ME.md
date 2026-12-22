# Entrega para o desenvolvimento

Esta pasta é o ponto de partida para quem vai levar o A Veloz para o projeto de verdade. Aqui estão o que já foi decidido, o que dá para reaproveitar, o que cada tela precisa fazer e o que ainda depende de uma resposta da loja.

Um aviso antes de tudo: este repositório é um **protótipo**. Ele roda sozinho, com dados de mentira, e nunca encostou no sistema da loja. Nada aqui substitui código de produção. A ideia é que o time use os protótipos como referência viva de comportamento e visual, e os tokens e textos como fonte única.

## Por onde começar

1. Abra os protótipos no navegador e brinque com eles. Cada um tem um botão "Protótipo" (ou um painel ao lado, no computador) para pular entre telas e forçar estados como carregando, vazio e erro.
   - App do cliente: https://aveloz-prototipo-app-cliente.netlify.app/cliente/
   - App do entregador: https://aveloz-prototipo-app-cliente.netlify.app/entregador/
   - Painel administrativo: https://aveloz-prototipo-app-cliente.netlify.app/admin/
   - Site: https://aveloz-prototipo-app-cliente.netlify.app/site/
2. Leia, nesta ordem:
   - [01-design-system.md](01-design-system.md): tokens para web, iOS e Android, componentes e regras de uso.
   - [02-telas-e-regras.md](02-telas-e-regras.md): as 61 telas dos quatro produtos, com estados e regras de comportamento.
   - [03-dados-e-integracoes.md](03-dados-e-integracoes.md): o que cada tela precisa receber e enviar, e onde os modelos dos protótipos não batem entre si.
   - [04-pendencias.md](04-pendencias.md): decisões que a loja ainda precisa tomar. Não implemente essas partes antes da resposta.
   - [05-checklist-de-aceite.md](05-checklist-de-aceite.md): o que conferir antes de dizer que uma tela está pronta.
3. As imagens de cada tela, com todos os estados, estão em `docs/telas/` (uma pasta por produto e uma `visao-geral.png` em cada).

## O que levar para a produção

| Leve | Onde está |
| --- | --- |
| Tokens de cor, tipo, espaço, raio, sombra e movimento | `design-system/tokens/tokens.json` (fonte única). Já saem prontos em `tokens.css` (web), `ios/AvelozTokens.swift` e `android/AvelozTokens.kt`. |
| Logo, monograma, mascote (18 poses) e fotos da marca | `assets/` |
| Comportamento e visual de cada componente | `design-system/components/` (React). No iOS e no Android, use como especificação. |
| Textos de interface, mensagens de erro e de estado vazio | Dentro das telas em `apps/*/screens/`. Copie o texto, não reescreva: ele já passou pelo tom da marca. |
| Regras de validação que rodam no navegador | CPF com dígito verificador, máscaras de CPF, telefone e CEP, em `apps/cliente/data.ts`. |

## O que NÃO levar

- Os arquivos `data.ts` e `store.tsx` de cada app. São dados fictícios e um estado em memória, só para o protótipo andar.
- O botão e o painel "Protótipo", a moldura de iPhone e as opções de apresentação.
- O QR do Pix (`FakeQr`): ele é desenhado a partir do número do pedido e não paga nada. Na produção o QR e o código vêm do provedor de pagamento.
- Os "atalhos" de teste: código 123456, cupom VELOZ10, CEP 09999-000, CPF de exemplo e a senha `aveloz` da capa Em breve.
- Os tempos simulados (Pix confirmando sozinho em 15 segundos, oferta de rota chegando depois do login). Na produção isso vem de eventos do servidor.

## Como rodar o protótipo na sua máquina

```bash
npm install
```

```bash
npm run dev
```

Abra http://localhost:3000. Para conferir tipos e gerar a versão estática:

```bash
npm run typecheck
```

```bash
npm run build
```

Se mudar um token, edite só `tokens.json` e rode `npm run tokens`. Ele gera de novo os três arquivos (web, Swift e Kotlin).

## Stack do protótipo e da produção

O protótipo usa Next.js 15, React 19, TypeScript, Tailwind CSS 4, Framer Motion e Lucide. A produção, segundo o `PRODUCT.md`, usa SwiftUI (iOS), Jetpack Compose (Android) e Next.js (site e painel). Para site e painel, boa parte dos componentes pode ser adaptada direto. Para os apps nativos, os componentes servem de especificação visual e de comportamento.

## Figma

O arquivo do design system está em https://www.figma.com/design/E3huNNsLnocFOUhHe8arzE com variáveis, estilos de texto e os componentes básicos. As telas dos quatro produtos ainda não estão lá porque o plano do Figma bateu o limite de uso da integração. O estado exato está em `docs/figma-estado.md`. Até lá, os protótipos e as imagens em `docs/telas/` são a referência.
