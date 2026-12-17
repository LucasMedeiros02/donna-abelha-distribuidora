/**
 * Informações institucionais e de contato confirmadas pela empresa.
 * Altere aqui para atualizar o site inteiro.
 */
export const SITE = {
  brand: "Donna Abelha",
  company: "CMF Distribuidora",
  fullName: "Donna Abelha Distribuidora",
  location: "Iraquara, Bahia, Brasil",
  hours: "Segunda a sexta, das 8h às 18h",
  deliveryNote: "Atendemos diferentes regiões. Consulte a disponibilidade de entrega.",
  whatsappPrimary: { number: "5575998603155", display: "(75) 99860-3155" },
  whatsappSecondary: { number: "5575999149850", display: "(75) 99914-9850" },
  instagram: [
    { handle: "@donnaabelha.oficial", url: "https://www.instagram.com/donnaabelha.oficial/" },
    { handle: "@cmfdistribuidora", url: "https://www.instagram.com/cmfdistribuidora/" },
  ],
} as const;

export const NAV_ITEMS = [
  { to: "/", label: "Início" },
  { to: "/empresa", label: "A empresa" },
  { to: "/produtos", label: "Produtos" },
  { to: "/diferenciais", label: "Diferenciais" },
  { to: "/contato", label: "Contato" },
] as const;

export const SEGMENTS = [
  "Açaiterias",
  "Sorveterias",
  "Gelaterias",
  "Lanchonetes",
  "Cafeterias",
  "Restaurantes",
  "Mercados",
  "Negócios de delivery",
  "Empreendedores que desejam iniciar atividades nesses segmentos",
] as const;
