import AnimateOnScroll from './AnimateOnScroll'

const partners = [
  {
    name: 'Remelli Impianti Srl',
    country: 'Italy',
    description: 'Renewable energy & conventional power distribution',
  },
  {
    name: 'Koncar D&ST Inc.',
    country: 'Croatia',
    description: 'High-quality distribution transformer manufacturing',
  },
  {
    name: 'CDM s.a.s',
    country: 'Italy',
    description: 'Engineering and road construction',
  },
]

export default function Partners() {
  return (
    <section id="partners" className="py-20 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <AnimateOnScroll variant="fadeUp">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold italic text-navy mb-4">Our Partners</h2>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={50}>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Strategic international partnerships for world-class engineering solutions.
            </p>
          </AnimateOnScroll>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <AnimateOnScroll key={partner.name} variant={index === 1 ? 'scale' : index === 0 ? 'slideLeft' : 'slideRight'} delay={index * 80}>
              <div className="glass-light rounded-2xl p-8 border border-white/80 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <div className="w-24 h-24 rounded-2xl neu-pressed flex items-center justify-center mb-6">
                  <span className="text-3xl font-bold text-gold">{partner.name.charAt(0)}</span>
                </div>
                <h3 className="text-xl font-semibold text-navy mb-1">{partner.name}</h3>
                <p className="text-gold text-sm font-medium mb-3">{partner.country}</p>
                <p className="text-gray-600">{partner.description}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
