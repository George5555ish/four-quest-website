import AnimateOnScroll from './AnimateOnScroll'

const services = [
  {
    icon: '⚡',
    title: 'Electricity Distribution & Management',
    description: 'High/low voltage, underground and overhead transmission and distribution systems.',
  },
  {
    icon: '🏗️',
    title: 'Building & Construction',
    description: 'Residential and commercial construction, supervision, and infrastructure projects.',
  },
  {
    icon: '🔌',
    title: 'Distribution Transformers',
    description: 'Supply and installation of 100KVA–500KVA oil-immersed and dry-type transformers (11/0.415KV and 33/0.415KV), manufactured by Koncar D&ST.',
  },
  {
    icon: '☀️',
    title: 'Solar/Off-Grid Power Systems',
    description: 'Off-grid and grid-tie solar backup power systems from 3kW to 12kW+.',
  },
  {
    icon: '💡',
    title: 'Solar Street Lighting',
    description: 'Off-grid solar LED street lighting systems with automated charge control.',
  },
  {
    icon: '💧',
    title: 'Solar Borehole & Water Pumping',
    description: 'Grundfos SQ/SQE/S series solar-powered deep well submersible pumps.',
  },
  {
    icon: '🔥',
    title: 'Cogeneration (CHP)',
    description: 'Combined heat and power plants using natural gas or biomethane; 70–90% efficiency.',
  },
  {
    icon: '📋',
    title: 'Engineering Consultancy',
    description: 'Conceptual planning through commissioning and maintenance.',
  },
  {
    icon: '📦',
    title: 'Equipment Procurement',
    description: 'Sourcing and supply of electrical, mechanical, and agricultural equipment.',
  },
  {
    icon: '🌿',
    title: 'Alternative Energy Technology',
    description: 'Solar PV systems, LED traffic control, renewable energy solutions.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <AnimateOnScroll variant="fadeUp">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold italic text-navy mb-4">Our Services</h2>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={50}>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              End-to-end engineering solutions from design through procurement, installation, commissioning, and maintenance.
            </p>
          </AnimateOnScroll>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <AnimateOnScroll key={service.title} variant={index % 4 === 0 ? 'slideLeft' : index % 4 === 2 ? 'slideRight' : 'fadeUp'} delay={index * 40}>
              <div className="neu-raised rounded-xl p-6 border border-white hover:shadow-xl hover:border-gold/20 transition-all duration-300 group h-full">
                <div className="w-14 h-14 rounded-xl neu-pressed flex items-center justify-center text-2xl mb-4 group-hover:neu-flat transition-all">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
