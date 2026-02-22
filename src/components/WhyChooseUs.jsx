import AnimateOnScroll from './AnimateOnScroll'

const highlights = [
  { icon: '✓', text: 'Incorporated since 2012' },
  { icon: '✓', text: 'International partnerships (Italy & Croatia)' },
  { icon: '✓', text: 'IEC/DIN/ANSI-compliant transformer supply' },
  { icon: '✓', text: 'End-to-end: design → procurement → installation → commissioning → maintenance' },
  { icon: '✓', text: "Track record across Nigeria's public & private sectors" },
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <AnimateOnScroll variant="fadeUp">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold italic text-white mb-4">Why Choose Us</h2>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={50}>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Trusted engineering excellence with over a decade of proven delivery.
            </p>
          </AnimateOnScroll>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {highlights.map((item, index) => (
            <AnimateOnScroll key={item.text} variant="fadeUp" delay={index * 80}>
              <div className="neu-dark rounded-xl p-6 hover:border-gold/30 transition-all duration-300 group flex items-start gap-4">
                <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-gold/20 border border-gold/30 flex items-center justify-center text-gold font-bold">
                  {item.icon}
                </span>
                <p className="text-white font-medium">{item.text}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
