import { products } from '@/lib/data'

export default function FeaturedProducts() {
  return (
    <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto bg-surface-container-lowest">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="font-display-lg text-display-lg-mobile md:text-headline-md text-on-surface mb-4">
            Curated Selection
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Masterpieces forged in darkness, designed for the light. Explore our most sought-after timepieces.
          </p>
        </div>
        <a
          className="font-label-caps text-label-caps text-on-surface hover:text-primary transition-colors uppercase tracking-widest border-b border-outline-variant/40 pb-1"
          href="#"
        >
          View All Timepieces
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <div
            key={product.id}
            className="group flex flex-col ghost-border bg-surface hover:border-primary-container/30 transition-all duration-300"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#0c0f0f] flex items-center justify-center p-8">
              <img
                alt={product.alt}
                className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-110 drop-shadow-2xl"
                src={product.image}
              />
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <span className={`px-2 py-1 border font-label-caps text-[10px] uppercase tracking-widest ${
                    product.badgeVariant === 'limited'
                      ? 'border-primary/50 text-primary'
                      : 'border-outline-variant text-on-surface-variant'
                  }`}>
                    {product.badge}
                  </span>
                </div>
              )}
            </div>

            <div className="p-6 flex justify-between items-end gap-4">
              <div className="flex flex-col gap-4 w-full">
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline-sm text-body-lg text-on-surface">{product.name}</h3>
                  <p className="font-label-caps text-label-caps text-primary tracking-widest">{product.price}</p>
                </div>
                <button className="w-full py-3 border border-outline-variant/50 text-on-surface font-label-caps text-[10px] uppercase tracking-widest transition-all duration-300 hover:border-primary hover:text-primary active:scale-[0.98]">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
