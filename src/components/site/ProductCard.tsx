import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import type { Category, Product } from "@/data/catalog";
import { productMessage } from "@/lib/whatsapp";

/** Card padronizado do catálogo: sem preço, com consulta pelo WhatsApp. */
export function ProductCard({ product, category }: { product: Product; category: Category | undefined }) {
  return (
    <li className="flex h-full flex-col rounded-lg border bg-card p-4">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
        {category ? (
          <img
            src={category.image}
            alt={`Imagem ilustrativa da categoria ${category.name}`}
            loading="lazy"
            width={72}
            height={72}
            className="size-18 shrink-0 rounded-md object-cover"
          />
        ) : (
          <div className="size-18 shrink-0 rounded-md bg-secondary" aria-hidden="true" />
        )}
        <div className="min-w-0">
          {category ? (
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-violet">
              {category.name}
            </p>
          ) : null}
          <h3 className="mt-1 text-base font-semibold leading-snug">{product.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{product.presentation}</p>
        </div>
      </div>
      <WhatsAppLink
        message={productMessage(product)}
        variant="outline"
        className="mt-4 w-full border-whatsapp/40 text-whatsapp hover:bg-whatsapp/10 hover:text-whatsapp"
      >
        Consultar pelo WhatsApp
        <span className="sr-only">
          : {product.name}, {product.presentation}
        </span>
      </WhatsAppLink>
    </li>
  );
}
