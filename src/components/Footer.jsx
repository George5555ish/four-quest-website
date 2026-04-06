const footerLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-navy text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <a href="#hero" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gold">4Q</span>
            <span className="font-semibold">Four Quest Services Limited</span>
          </a>
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-8 pt-8 border-t border-white/10 text-center text-white/60 text-sm">
          <p>© 2024 Four Quest Services Limited. All Rights Reserved.</p>
          <p className="mt-2">Head Office: New Horizon 2 Estate Elegusi, Lekki phase 1 | Branch: 3 Dep Street, Maitama, Abuja</p>
          <p className="mt-1">08033219289 | 08050596103</p>
          <p className="mt-4 text-white/50">
            BUILT BY <span className="font-bold text-white/70">IJEOMA MBAJIAKU</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
