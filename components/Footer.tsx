const FOOTER_LINKS = ['COLLECTIONS', 'COMPANY', 'SUPPORT', 'PRIVACY', 'PRESS']

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full px-margin-mobile md:px-margin-desktop py-section-padding flex flex-col md:flex-row justify-between items-start gap-gutter max-w-container-max mx-auto border-t border-outline-variant/30">
      <div className="flex flex-col gap-4">
        <span className="font-display-lg text-headline-sm text-primary uppercase tracking-widest">
          AURELINE
        </span>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xs">
          © 2024 AURELINE. TIMELESS PRECISION.
        </p>
      </div>

      <div className="flex flex-wrap gap-x-12 gap-y-6 mt-8 md:mt-0">
        {FOOTER_LINKS.map(link => (
          <a
            key={link}
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300 focus:underline decoration-primary underline-offset-4"
            href="#"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  )
}
