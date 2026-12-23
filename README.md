# Diva da Prospecção

Site da Bianca Lolli. A ideia toda gira em torno de uma porta: ela vendeu colchão de porta em porta, e é por portas que o visitante passa enquanto navega.

Feito com Next.js, React, TypeScript, Tailwind CSS e Motion. O build gera arquivos estáticos, servidos pelo Cloudflare Workers.

## Onde trocar cada coisa

| O quê | Onde |
| --- | --- |
| Número do WhatsApp, redes, endereço do site | `lib/site.ts` |
| Vídeos, entrevistas e materiais | lista `publicacoes` em `lib/site.ts` |
| Serviços, temas, etapas e frases | `lib/conteudo.ts` |
| Fotos | `fotos-originais/`, depois `npm run fotos` |
| Cores e fontes | começo de `app/globals.css` |
| Imagem que aparece ao compartilhar o link | `public/og.png` |

Enquanto o WhatsApp estiver vazio, os botões e o formulário levam para o direct do Instagram.

## Rodar e publicar

```bash
npm install
npm run dev      # abre em http://localhost:3000
npm run deploy   # publica no Cloudflare (precisa de CLOUDFLARE_API_TOKEN)
```

**Netlify:** o `netlify.toml` já traz tudo configurado. Conecte o repositório, ou rode `npm run build` e arraste a pasta `out` para app.netlify.com/drop.

**Cloudflare**, para publicar sozinho a cada mudança: no painel do Cloudflare, Workers, conecte este repositório com build `npm run build` e deploy `npx wrangler deploy`.
