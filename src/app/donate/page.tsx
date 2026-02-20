'use client';
import { Heart, Building2, Users, Shield } from 'lucide-react';

const tiers = [
  { amount: '$50', label: 'Supporter', desc: 'Helps fund resident community programs and tenant engagement events.' },
  { amount: '$250', label: 'Advocate', desc: 'Supports due diligence costs for evaluating potential property acquisitions.' },
  { amount: '$1,000', label: 'Champion', desc: 'Contributes to legal and closing costs for affordable housing acquisitions.' },
  { amount: '$5,000+', label: 'Cornerstone', desc: 'Directly enables the acquisition and preservation of affordable housing units.' },
];

export default function Donate() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-[#FAF8F5] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">Donate</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A1628] mt-3 mb-6">
              Invest in housing. Invest in community.
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Your donation supports the direct acquisition and preservation of affordable housing 
              across Ontario. Every dollar helps us compete in the market and secure homes for 
              families who need them.
            </p>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tiers.map((t, i) => (
              <div key={i} className={`rounded-2xl p-8 border transition-all hover:shadow-lg ${
                i === 3 ? 'bg-[#0A1628] border-[#0A1628] text-white' : 'bg-white border-gray-100'
              }`}>
                <div className="text-3xl font-bold mb-1">{t.amount}</div>
                <div className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
                  i === 3 ? 'text-[#1B8A6B]' : 'text-[#1B8A6B]'
                }`}>{t.label}</div>
                <p className={`text-sm leading-relaxed ${i === 3 ? 'text-gray-300' : 'text-gray-500'}`}>{t.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#FAF8F5] rounded-2xl p-8 sm:p-10 text-center">
            <Heart className="text-[#1B8A6B] mx-auto mb-4" size={32} />
            <h3 className="text-2xl font-bold text-[#0A1628] mb-3">Donation Portal Coming Soon</h3>
            <p className="text-gray-500 max-w-xl mx-auto mb-6">
              We&apos;re setting up our secure donation system. In the meantime, please contact us 
              directly to discuss how you&apos;d like to contribute.
            </p>
            <a href="mailto:info@riverbankcommunity.ca" className="inline-flex items-center gap-2 bg-[#1B8A6B] hover:bg-[#156B53] text-white font-semibold px-8 py-4 rounded-xl transition-all">
              Email Us to Donate
            </a>
          </div>
        </div>
      </section>

      {/* Where money goes */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Where your donation goes</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Building2, pct: '70%', label: 'Housing Acquisition & Preservation', desc: 'Direct acquisition costs, closing fees, and capital improvements to acquired buildings.' },
              { icon: Users, pct: '20%', label: 'Resident Services & Programs', desc: 'Community programming, employment support, and tenant engagement initiatives.' },
              { icon: Shield, pct: '10%', label: 'Operations & Governance', desc: 'Administrative costs, legal compliance, and organizational development.' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#1B8A6B]/20 mb-4">
                  <item.icon className="text-[#1B8A6B]" size={24} />
                </div>
                <div className="text-3xl font-bold text-white mb-1">{item.pct}</div>
                <h3 className="text-sm font-semibold text-[#1B8A6B] uppercase tracking-wider mb-2">{item.label}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
