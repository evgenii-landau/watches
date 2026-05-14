export default function TopNav() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center px-margin-mobile md:px-margin-desktop py-6 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 shadow-none glass-nav">
      <div className="flex flex-1 justify-start">
        <a
          className="font-display-lg text-headline-sm tracking-widest text-primary uppercase"
          href="#"
        >
          AURELINE
        </a>
      </div>

      <div className="hidden md:flex flex-none gap-12 items-center">
        {['MEN', 'WOMEN', 'LIMITED EDITION', 'ABOUT', 'CONTACT'].map((link) => (
          <a
            key={link}
            className="font-label-caps text-label-caps tracking-[0.2em] text-on-surface hover:text-primary transition-colors duration-300"
            href="#"
          >
            {link}
          </a>
        ))}
      </div>

      <div className="flex flex-1 gap-6 items-center justify-end">
        {(['search', 'person', 'shopping_bag'] as const).map((icon) => (
          <button
            key={icon}
            className="text-on-surface hover:text-primary-container transition-all duration-500 active:scale-95"
            aria-label={icon}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
              {icon}
            </span>
          </button>
        ))}
        <button
          className="md:hidden text-on-surface hover:text-primary-container transition-all duration-500 active:scale-95"
          aria-label="menu"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
            menu
          </span>
        </button>
      </div>
    </nav>
  )
}
