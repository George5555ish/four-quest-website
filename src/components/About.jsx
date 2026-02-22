import AnimateOnScroll from './AnimateOnScroll'

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <AnimateOnScroll variant="fadeUp">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold italic text-navy mb-4">About Us</h2>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={50}>
            <p className="text-lg text-gray-600">
              Four Quest Services Limited is a CAC-registered limited liability company incorporated in June 2012, 
              specializing in civil, mechanical, and electrical engineering with a focus on transformers and energy solutions.
            </p>
          </AnimateOnScroll>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          <AnimateOnScroll variant="slideLeft">
            <div className="space-y-6">
              <p className="text-gray-600 leading-relaxed">
                Our CEO, a returnee from Italy, founded the company with a vision to bring international expertise 
                and partnerships to Nigeria's energy and infrastructure sector. We maintain a professionally 
                efficient organization committed to employee wellbeing.
              </p>
              <p className="text-gray-600 leading-relaxed">
                With approximately 10 qualified engineers and technicians in Nigeria, plus a dedicated team of 
                foreign experts in Italy, we combine local knowledge with global standards to deliver 
                world-class projects across the country.
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll variant="slideRight">
            <div className="space-y-6">
              <div className="glass-light rounded-xl p-6 border border-white/80">
                <h3 className="text-lg font-semibold text-navy mb-4">International Partnerships</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-gold mt-1">▸</span>
                    <div>
                      <strong className="text-navy">Remelli Impianti Srl</strong> (Italy) — 
                      <span className="text-gray-600"> Renewable energy & conventional power distribution experts</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold mt-1">▸</span>
                    <div>
                      <strong className="text-navy">Koncar D&ST Inc.</strong> (Croatia) — 
                      <span className="text-gray-600"> High-quality distribution transformer manufacturer</span>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="neu-flat rounded-xl pl-4 py-4 border-l-4 border-gold">
                  <p className="text-sm text-gray-500">Head Office</p>
                  <p className="font-medium text-navy">New Horizon 2 Estate Elegusi, Lekki phase 1</p>
                </div>
                <div className="neu-flat rounded-xl pl-4 py-4 border-l-4 border-gold">
                  <p className="text-sm text-gray-500">Branch Office</p>
                  <p className="font-medium text-navy">3 Dep Street, Maitama, Abuja</p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
