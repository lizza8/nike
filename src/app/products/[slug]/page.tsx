import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/components/lib/data";
import { ProductGallery } from "@/components/sections/ProductGallery";
import { Accordion } from "@/components/ui/Accordion";
import { RelatedProducts } from "@/components/sections/RelatedProducts";
import { Button } from "@/components/ui/Button";

const sizes = ["6", "7", "8", "9", "10", "11", "12"];

type ProductPageProps = {
  params: { slug: string };
};

export const metadata = {
  title: "Product — Nike Inspired",
};

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <div className="bg-black px-6 pb-20 pt-12 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <ProductGallery images={product.gallery} name={product.name} />
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
                  {product.category}
                </p>
                <h1 className="mt-4 font-heading text-5xl uppercase tracking-[0.08em] text-white">
                  {product.name}
                </h1>
                <p className="mt-2 text-lg font-semibold text-volt">
                  ${product.price}
                </p>
                <p className="mt-4 text-sm text-white/70">
                  {product.description}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                  Colorways
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.colorways.map((color) => (
                    <span
                      key={color}
                      className="rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                  Select size
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70 transition hover:border-volt hover:text-volt"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button ariaLabel="Add to bag">Add to Bag</Button>
                <Button variant="outline" ariaLabel="Favorite">
                  Favorite
                </Button>
              </div>
              <div>
                <Accordion
                  items={[
                    {
                      title: "Description",
                      content:
                        "Next-gen cushioning meets engineered support, crafted for relentless motion and style.",
                    },
                    {
                      title: "Tech Specs",
                      content:
                        "ZoomX foam, carbon-infused shank, flyknit upper, reflective detailing.",
                    },
                    {
                      title: "Shipping & Returns",
                      content:
                        "Free standard shipping and 30-day returns on all concept products.",
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <RelatedProducts />
    </>
  );
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}
