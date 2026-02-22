import AnimateOnScroll from './AnimateOnScroll'

const specs = [
  { spec: 'Rating Range', value: '100KVA – 500KVA' },
  { spec: 'Voltage Ratio (Standard)', value: '11/0.415KV and 33/0.415KV' },
  { spec: 'Types', value: 'Oil-immersed (indoor/outdoor), Dry-type (indoor only)' },
  { spec: 'Manufacturer', value: 'Koncar D&ST Inc. (Croatia)' },
  { spec: 'Standards', value: 'IEC 60076, DIN 42523, ANSI' },
]

export default function Transformers() {
  return (
    <section id="transformers" className="py-20 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimateOnScroll variant="slideLeft">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold italic text-navy mb-4">Distribution Transformers</h2>
            <p className="text-lg text-gray-600 mb-6">
              Four Quest Services Limited supplies and installs high-quality distribution transformers 
              manufactured by <strong className="text-navy">Koncar D&ST Inc.</strong> (Croatia), a renowned 
              manufacturer with decades of experience in power distribution equipment.
            </p>
            <p className="text-gray-600 mb-6">
              Our transformer range covers 100KVA to 500KVA, available in both oil-immersed 
              (suitable for indoor and outdoor installation) and dry-type (indoor only) configurations. 
              We support both 11/0.415KV and 33/0.415KV voltage ratios to meet diverse project requirements.
            </p>
            <p className="text-gray-600">
              All transformers comply with international standards including IEC 60076, DIN 42523, 
              and ANSI, ensuring reliability and safety in Nigeria's demanding power distribution environment.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll variant="slideRight">
            <div className="neu-raised rounded-xl overflow-hidden border border-white shadow-xl">
              <div className="bg-navy px-6 py-4">
                <h3 className="text-lg font-semibold text-white">Product Specifications</h3>
                <p className="text-gold text-sm">Koncar D&ST Distribution Transformers</p>
              </div>
              <table className="w-full">
                <tbody>
                  {specs.map((row, index) => (
                    <tr
                      key={row.spec}
                      className={`border-b border-gray-100 ${
                        index % 2 === 0 ? 'bg-white' : 'bg-light-grey/50'
                      }`}
                    >
                      <td className="px-6 py-4 font-medium text-navy">{row.spec}</td>
                      <td className="px-6 py-4 text-gray-600">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="px-6 py-4 neu-flat border-t border-gray-100">
                <p className="text-sm text-gray-500">
                  ✓ IEC 60076 compliant &nbsp; ✓ DIN 42523 compliant &nbsp; ✓ ANSI compliant
                </p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
