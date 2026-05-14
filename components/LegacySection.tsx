const WORKSHOP_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMgxCw8FAhKuKNV_FuotLWjHZe7y2eMS5UGWFmA0UZ79L89jx-IXNj844DHgg-RPlpzZ4FTQHRYa6Nr13iHyC8frc22Ni4Kw36Q1TtEHwTiFTBXYWhBWRolrpaw-UEbgc-0wZy--5AGlySCoq_-HxeNf51t4WsG4_BIciymFI7CrF42cJzoH9Q1jiHY3NBedVKOVLw_RHX3FOIZl19bSAGo4lCyoVkUyosXxtZ5C9cHkZmzhCs9cf-_higGj2hXpyeRbHbsFKuANI'

export default function LegacySection() {
  return (
    <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto bg-background overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative group">
          <div className="absolute -inset-2 bg-primary/10 blur-xl opacity-50 group-hover:opacity-75 transition duration-1000" />
          <div className="relative aspect-square overflow-hidden ghost-border">
            <img
              alt="Watchmaker's Workshop"
              className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 transition-all duration-700"
              src={WORKSHOP_IMAGE}
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-[0.3em] mb-4 inline-block">
              Est. 1974
            </span>
            <h2 className="font-display-lg text-display-lg-mobile md:text-headline-md text-on-surface mb-6">
              The Art of Heritage
            </h2>
          </div>

          <div className="space-y-4">
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              For over half a century, Aureline has stood at the intersection of precision and artistry. Since our founding in 1974, we have dedicated ourselves to the mastery of horology, crafting timepieces that transcend mere function.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant/80">
              Every component of an Aureline watch is a testament to our commitment to midnight luxury. We believe that true precision is found in the smallest details, forged by steady hands and a legacy of Swiss excellence that continues to define the modern standard of high-end watchmaking.
            </p>
          </div>

          <div className="mt-4">
            <a
              className="inline-flex items-center gap-4 text-label-caps text-label-caps text-primary uppercase tracking-widest hover:translate-x-2 transition-transform duration-300"
              href="#"
            >
              Our Philosophy{' '}
              <span className="material-symbols-outlined text-sm">trending_flat</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
