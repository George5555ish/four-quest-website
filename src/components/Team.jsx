import AnimateOnScroll from './AnimateOnScroll'

const team = [
  {
    name: 'Henrietha Mbajiaku Nkiru',
    title: 'CEO / Principal Partner',
    bio: 'LLB Lagos State University, LLM Queen Mary University London, Doctorate (Walden University, USA), PMP/PgMP/PMI-PBA certified. 13+ years experience across real estate, engineering, oil & gas.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
  },
  {
    name: 'Toni Amaechi C.',
    title: 'Marketing Executive',
    bio: 'HND Banking (IMT Enugu), BSc Finance & Banking (University of Malta). 8 years at CDM s.a.s Italy as Asst. Manager Field Operations.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
  },
  {
    name: 'Engr. Macartan Onyekwere (MNSE, MNES)',
    title: 'Chief Engineer',
    bio: 'BEng Electrical Engineering (University of Benin, 1982). Extensive electrification experience across Delta, Akwa Ibom, Cross River states.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
  },
  {
    name: 'Engr. Alessandro Baldo',
    title: 'Technical Partner (Italy)',
    bio: 'BSc Civil Engineering. MD of CDM s.a.s Italy; expertise in road construction and infrastructure across Brazil, Uruguay, Argentina.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    name: 'Engr. Franchini Paolo',
    title: 'Project Manager, Solar PV',
    bio: 'BEng Electrical Engineering (University of Padova, 1999). Solar PV and transformer design specialist; formerly with Remelli Impianti Srl.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
  },
  {
    name: 'Engr. Jerome Izuchukwu U.',
    title: 'Site Engineer (Civil/Building)',
    bio: 'BEng Civil Engineering (University of Ilorin), COREN registered.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    name: 'Engr. Sylvester Aguanunu',
    title: 'Site Engineer (Electrical)',
    bio: 'BEng Electrical/Electronics (Nnamdi Azikiwe University), MSc (Abia State University). Transformer and solar PV installation expert.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
  },
]

export default function Team() {
  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <AnimateOnScroll variant="fadeUp">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold italic text-navy mb-4">Our Team</h2>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={50}>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experienced engineers and professionals with local expertise and international partnerships.
            </p>
          </AnimateOnScroll>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <AnimateOnScroll key={member.name} variant="scale" delay={index * 50}>
              <div className="neu-raised rounded-xl p-6 hover:shadow-xl transition-all duration-300 h-full border border-white">
                <h3 className="text-lg font-semibold text-navy">{member.name}</h3>
                <p className="text-gold text-sm font-medium mb-2">{member.title}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
