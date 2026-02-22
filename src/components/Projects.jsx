import { useState } from 'react'
import AnimateOnScroll from './AnimateOnScroll'

const categories = [
  { id: 'all', label: 'All' },
  { id: 'power', label: 'Power/Electrical' },
  { id: 'solar', label: 'Solar' },
  { id: 'construction', label: 'Construction' },
  { id: 'water', label: 'Water' },
]

const projects = [
  {
    id: 1,
    name: 'Transformer Installation for AEDC',
    description: 'Installed oil-immersed outdoor distribution transformer in CBD for Abuja Electricity Distribution Company PLC.',
    location: 'Abuja, FCT',
    role: 'Subcontractor to Zinnelo Global Services Ltd',
    category: 'power',
  },
  {
    id: 2,
    name: '12kW Solar Power System',
    description: 'Off-grid solar installation generating 12kW for client in remote area not connected to national grid.',
    location: 'Nsukka, Enugu State',
    role: 'Main Contractor',
    category: 'solar',
  },
  {
    id: 3,
    name: '3kW Grid-Tie Solar Backup',
    description: 'Grid-tie solar power backup system for residential client.',
    location: 'Abuja Suburb',
    role: 'Main Contractor',
    category: 'solar',
  },
  {
    id: 4,
    name: 'Solar Street Lighting — Akpugo',
    description: 'Off-grid solar LED street lighting installation.',
    location: 'Akpugo, Nkanu LGA, Enugu State',
    role: 'Main Contractor',
    category: 'solar',
  },
  {
    id: 5,
    name: 'Borehole — Energy Commission of Nigeria',
    description: 'Solar-powered borehole installation, subcontract from Energy Commission of Nigeria.',
    location: 'Ifake, Ekiti State',
    role: 'Subcontractor',
    category: 'water',
  },
  {
    id: 6,
    name: '500 Residential Block Renovation',
    description: 'Renovation and construction of 500 residential blocks in a Federal Housing Scheme.',
    location: 'Nigeria (Federal)',
    role: 'Main Contractor',
    category: 'construction',
  },
  {
    id: 7,
    name: 'Electrification — Isoko LGA',
    description: '87km, 33KV overhead line with 3 × 2.5MVA 33/11KV injection substations, multiple distribution substations and LV networks across 5 towns.',
    location: 'Delta State',
    role: 'Engineer',
    category: 'power',
  },
  {
    id: 8,
    name: 'Electrification — Ndokwa LGA',
    description: '51km, 33KV overhead line with 3 × 2.5MVA injection substations across 6 towns.',
    location: 'Delta State',
    role: 'Engineer',
    category: 'power',
  },
  {
    id: 9,
    name: 'Electrification — Nsasak/Essien Udim LGA',
    description: '200KVA 33/0.415KV substation, 5km LV network.',
    location: 'Akwa Ibom State',
    role: 'Regional Manager',
    category: 'power',
  },
  {
    id: 10,
    name: 'Naval Barracks Electrification',
    description: 'Installation of 11KV HT panel and electrification.',
    location: 'Atimbo Road, Calabar',
    role: 'Project Manager',
    category: 'power',
  },
  {
    id: 11,
    name: '11KV High Tension Works — Mobil Technical Training School',
    description: 'HT works.',
    location: 'Eket',
    role: 'Design Engineer',
    category: 'power',
  },
  {
    id: 12,
    name: 'Consultancy — Ibeno LGA Electrification',
    description: 'Electrification of Iwochang and Ukpenekang.',
    location: 'Akwa Ibom State',
    role: 'Project/Design Engineer',
    category: 'power',
  },
]

const categoryColors = {
  power: 'bg-blue-100 text-blue-800',
  solar: 'bg-amber-100 text-amber-800',
  construction: 'bg-emerald-100 text-emerald-800',
  water: 'bg-cyan-100 text-cyan-800',
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <AnimateOnScroll variant="fadeUp">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold italic text-navy mb-4">Past Contracts & Projects</h2>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={50}>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A track record of successful projects across Nigeria's public and private sectors.
            </p>
          </AnimateOnScroll>
        </div>

        {/* Filter buttons - always visible, no scroll animation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-navy text-white shadow-lg'
                  : 'neu-flat text-gray-600 hover:shadow-md hover:border-gold/20 border border-gray-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project cards - AnimateOnScroll observes each card individually, so newly rendered filtered cards animate in */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <AnimateOnScroll key={project.id} variant="fadeUp" delay={index * 40}>
              <div className="neu-raised rounded-xl p-6 border border-white hover:shadow-xl hover:border-gold/20 transition-all duration-300 group h-full">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${categoryColors[project.category]}`}>
                  {categories.find((c) => c.id === project.category)?.label}
                </span>
                <h3 className="text-lg font-semibold text-navy mb-2">{project.name}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 text-sm">
                  <span className="text-gray-500">📍 {project.location}</span>
                  <span className="text-gold font-medium">• {project.role}</span>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="text-center text-gray-500 py-12">No projects found in this category.</p>
        )}
      </div>
    </section>
  )
}
