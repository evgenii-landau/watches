import { collections } from '@/lib/data'

export default function CollectionsSection() {
  const large = collections.find(c => c.size === 'large')!
  const smalls = collections.filter(c => c.size === 'small')

  return (
    <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter h-auto md:h-[600px]">
        <a
          className="group relative col-span-1 md:col-span-8 overflow-hidden bg-surface-container flex items-end p-8 ghost-border transition-all duration-500 hover:border-primary-container/50 h-[400px] md:h-auto"
          href="#"
        >
          <img
            alt={large.alt}
            className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            src={large.image}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
          <div className="relative z-10">
            {large.badge && (
              <span className="inline-block px-3 py-1 border border-outline-variant text-on-surface-variant font-label-caps text-[10px] uppercase tracking-widest mb-3 backdrop-blur-sm">
                {large.badge}
              </span>
            )}
            <h2 className="font-headline-md text-headline-md text-on-surface mb-2">{large.name}</h2>
            <span className="font-label-caps text-label-caps text-primary tracking-widest flex items-center gap-2 opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
              Explore <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </span>
          </div>
        </a>

        <div className="col-span-1 md:col-span-4 flex flex-col gap-gutter h-full">
          {smalls.map(c => (
            <a
              key={c.id}
              className="group relative flex-1 overflow-hidden bg-surface-container flex items-end p-8 ghost-border transition-all duration-500 hover:border-primary-container/50 min-h-[300px] md:min-h-0"
              href="#"
            >
              <img
                alt={c.alt}
                className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                src={c.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              <div className="relative z-10">
                {c.badge && (
                  <span className={`inline-block px-3 py-1 border font-label-caps text-[10px] uppercase tracking-widest mb-3 backdrop-blur-sm ${
                    c.badgeVariant === 'exclusive'
                      ? 'border-primary/50 text-primary'
                      : 'border-outline-variant text-on-surface-variant'
                  }`}>
                    {c.badge}
                  </span>
                )}
                <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">{c.name}</h2>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
