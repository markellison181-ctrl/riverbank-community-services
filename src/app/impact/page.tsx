'use client';
import { Building2, DollarSign, Users, TrendingDown, MapPin, Clock } from 'lucide-react';

const metrics = [
  { icon: Building2, value: '500+', label: 'Affordable units targeted for acquisition in first 3 years' },
  { icon: DollarSign, value: '$50M+', label: 'Housing investment pipeline across Ontario' },
  { icon: Users, value: '1,000+', label: 'Residents to be served through direct housing programs' },
  { icon: TrendingDown, value: '30%+', label: 'Below-market rents maintained vs. comparable units' },
  { icon: MapPin, value: '12', label: 'Ontario communities targeted for housing preservation' },
  { icon: Clock, value: '99yr', label: 'Minimum affordability covenant term on acquired properties' },
];

export default function Impact() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-[#FAF8F5] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">Impact</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A1628] mt-3 mb-6">
              Measuring what matters.
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              We believe in radical transparency. Every dollar invested, every unit acquired, and 
              every resident served is tracked and reported to our stakeholders and the public.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {metrics.map((m, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#1B8A6B]/10 flex items-center justify-center mb-5">
                  <m.icon className="text-[#1B8A6B]" size={22} />
                </div>
                <div className="text-3xl font-bold text-[#0A1628] mb-2">{m.value}</div>
                <p className="text-gray-500 text-sm leading-relaxed">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Theory of Change */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">Theory of Change</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-8">
              From acquisition to community impact
            </h2>
            <div className="space-y-8">
              {[
                { title: 'Remove from speculative market', desc: 'Each acquisition permanently removes affordable housing stock from the speculative market, preventing rent escalation and tenant displacement.' },
                { title: 'Stabilize residents', desc: 'Existing tenants maintain their homes at current rents. No renovictions. No above-guideline increases. Stability enables everything else.' },
                { title: 'Invest in buildings', desc: 'Capital improvements are funded through government programs and operations — not passed through to tenants as rent increases.' },
                { title: 'Build community', desc: 'Resident services, employment connections, and community programming create thriving neighborhoods where people want to stay.' },
                { title: 'Scale the model', desc: 'Each successful acquisition builds the track record that unlocks larger government partnerships and more ambitious projects.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-[#1B8A6B]/20 flex items-center justify-center">
                      <span className="text-[#1B8A6B] font-bold text-sm">{i + 1}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reporting */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#0A1628] mb-4">Annual Impact Reports</h2>
          <p className="text-gray-500 text-lg mb-8">
            We publish annual impact reports detailing our acquisitions, financial performance, 
            resident outcomes, and community impact. Reports will be available here once our first 
            operating year concludes.
          </p>
          <div className="inline-flex items-center gap-2 bg-[#1B8A6B]/10 text-[#1B8A6B] font-medium px-6 py-3 rounded-xl text-sm">
            First annual report: Coming 2027
          </div>
        </div>
      </section>
    </>
  );
}
