# Figma: onde paramos

Arquivo: AVELOZ — DESIGN SYSTEM & DIGITAL PRODUCTS (https://www.figma.com/design/E3huNNsLnocFOUhHe8arzE)

## Já está no arquivo (feito e conferido por captura)

Página **00 · Marca e Design System**
- Variáveis: Primitivos (14 cores, escondidas dos seletores), Cor (25 papéis com apelido para os primitivos e código `var(--color-...)`), Espaço e raio (10 espaços, 5 raios).
- Estilos de texto: Display, Título, Preço, Subtítulo, Corpo, Corpo forte, Destaque, Apoio, Legenda.
- Sombras: Sombra 1, 2 e 3.
- Marca: Logo (Principal e Branca, a partir dos SVG oficiais), Monograma AV, Mascote com as 18 poses oficiais.
- 42 ícones Lucide como componentes, com o traço ligado à cor de texto.
- Componentes: Riscos de velocidade, Botão (4 tipos x 3 tamanhos, rótulo e ícone editáveis), Botão de ícone, Chip, Contador de quantidade (8 variações), Selo de economia, Preço, Foto do produto, Card de produto (grade e trilho, com e sem item), Campo de busca, Campo de texto (padrão e erro), Aviso (5 tons), Toast, Item da barra de abas, Barra de abas, Progresso do frete grátis, Barra de status iPhone.

Página **01 · Apps (cliente e entregador)** (feito em 22/12/2026)
- Seção "App do cliente · iPhone 15 (393×852)": 18 telas, de 01 Splash a 18 Sair da conta.
- Seção "App do entregador · iPhone 15 (393×852)": 13 telas, de 01 Login a 13 Perfil.

Página **02 · Web (painel administrativo e site)** (feito em 22/12/2026)
- Seção "Painel administrativo · desktop 1440": 16 páginas, de 01 Dashboard a 16 Analytics.
- Seção "Site · desktop 1440": 16 páginas, de 01 Home a 16 Página não encontrada.

Como essas 63 telas foram feitas: cada tela do protótipo publicado foi aberta no navegador, convertida em HTML com as fontes da marca embutidas e importada pelo `html_to_figma`. Viram camadas editáveis (frames com auto layout, textos em Exo 2 e Nunito Sans, ícones em vetor). Antes de importar, cada lote foi conferido por captura local, lado a lado com o protótipo. Elas não são instâncias dos componentes da página 00: os componentes continuam lá como referência, mas trocar um botão do sistema não atualiza estas telas. O código Pix usava uma fonte que o Figma não tem e passou para Roboto Mono.

O plano Starter permite só 3 páginas, por isso apps e web dividem página, cada produto na sua seção.

## Falta

1. Conferir no Figma, a olho, as 63 telas importadas (a última chamada de captura bateu no limite do plano).
2. Marcar as quatro seções como "Pronto para desenvolvimento" no Dev Mode. O plugin não deixa fazer isso por código; é um clique em cada seção.
3. Conferir se as imagens do guepardo aparecem na página 00.
4. Ligar as telas como protótipo clicável (opcional; o protótipo navegável completo já está publicado na Netlify).
5. Se quiser telas que acompanham o design system, trocar aos poucos os elementos repetidos (botões, cards, barra de abas) por instâncias dos componentes da página 00.

## Por que parou

O plano Starter do Figma tem um limite de chamadas da integração (MCP). Ele foi atingido em 02/12/2026 e de novo em 22/12/2026, logo depois de organizar as telas. Volta quando o limite renovar ou com um plano pago.

Os IDs de tudo que foi criado estão em `docs/figma-estado.json`, para continuar sem duplicar nada.
