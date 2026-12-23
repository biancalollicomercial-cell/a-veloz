/**
 * Tudo o que você pode querer trocar sem mexer no resto do site.
 */
export const site = {
  /** Endereço final do site (usado no Google e nas prévias de link). */
  url: "https://diva-da-prospeccao.workers.dev",

  /**
   * WhatsApp com DDI e DDD, só números. Exemplo: "5511999998888".
   * Enquanto estiver vazio, os botões de conversa levam para o direct do Instagram.
   */
  whatsapp: "",
  mensagemWhatsapp: "Oi, Bianca! Vim pelo site e quero conversar.",

  canais: [
    { nome: "Instagram", usuario: "@divadaprospeccao", url: "https://www.instagram.com/divadaprospeccao" },
    { nome: "X", usuario: "@diva_prospeccao", url: "https://x.com/diva_prospeccao" },
    // LinkedIn e YouTube abrem a busca pelo nome. Troque pelos endereços diretos dos perfis.
    { nome: "LinkedIn", usuario: "Diva da Prospecção", url: "https://www.linkedin.com/search/results/all/?keywords=Diva%20da%20Prospec%C3%A7%C3%A3o" },
    { nome: "YouTube", usuario: "Diva da Prospecção", url: "https://www.youtube.com/results?search_query=Diva+da+Prospec%C3%A7%C3%A3o" },
  ],
};

export const direct = "https://ig.me/m/divadaprospeccao";

export function linkConversa(mensagem = site.mensagemWhatsapp) {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}` : direct;
}

export type Publicacao = { tipo: "Vídeo" | "Entrevista" | "Participação" | "Material" | "Publicação"; titulo: string; url: string; onde: string };

/**
 * Vídeos, entrevistas, participações e materiais.
 * Cada item novo aparece sozinho na seção "Conteúdo". Exemplo:
 * { tipo: "Entrevista", titulo: "Nome da entrevista", url: "https://...", onde: "Nome do podcast" }
 */
export const publicacoes: Publicacao[] = [];
