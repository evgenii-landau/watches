const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMgxCw8FAhKuKNV_FuotLWjHZe7y2eMS5UGWFmA0UZ79L89jx-IXNj844DHgg-RPlpzZ4FTQHRYa6Nr13iHyC8frc22Ni4Kw36Q1TtEHwTiFTBXYWhBWRolrpaw-UEbgc-0wZy--5AGlySCoq_-HxeNf51t4WsG4_BIciymFI7CrF42cJzoH9Q1jiHY3NBedVKOVLw_RHX3FOIZl19bSAGo4lCyoVkUyosXxtZ5C9cHkZmzhCs9cf-_higGj2hXpyeRbHbsFKuANI'

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center pt-[88px] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          alt="Hero Watch"
          className="w-full h-full object-cover opacity-40"
          src={HERO_IMAGE}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col items-center">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6 drop-shadow-2xl">
          Timeless Precision
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
          The Art of Swiss Watchmaking. Experience uncompromised quality and midnight luxury in every detail.
        </p>
        <a
          className="inline-flex items-center justify-center bg-primary-container text-on-primary-container px-10 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary transition-colors duration-300 gold-glow"
          href="#"
        >
          Shop Now
        </a>
      </div>
    </section>
  )
}
