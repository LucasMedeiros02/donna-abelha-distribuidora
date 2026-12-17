/**
 * MATERIAIS OFICIAIS PENDENTES
 *
 * Cada item abaixo é um espaço reservado. Enquanto o valor for `null`, o site
 * mostra um espaço neutro no lugar. Para substituir, informe a URL da imagem
 * (ou o texto, no caso do tempo de mercado) e o site passa a exibi-lo.
 */
interface PendingMedia {
  /** Logotipo oficial da Donna Abelha. */
  logoDonnaAbelha: string | null;
  /** Logotipo da CMF Distribuidora, caso exista. */
  logoCmf: string | null;
  /** Logotipo da Fruta Brasileira, se disponível e autorizado. */
  logoFrutaBrasileira: string | null;
  /** Fotografias reais do estoque e da estrutura. */
  operationPhotos: (string | null)[];
  /** Tempo de mercado / história, texto fornecido pela empresa. */
  companyHistory: string | null;
}

export const MEDIA: PendingMedia = {
  logoDonnaAbelha: null,
  logoCmf: null,
  logoFrutaBrasileira: null,
  operationPhotos: [null, null, null],
  companyHistory: null,
};
