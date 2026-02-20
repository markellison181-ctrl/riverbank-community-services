'use client';
import Link from 'next/link';
import { Building2, Handshake, Heart, Home, ArrowRight, FileCheck, Landmark } from 'lucide-react';

const programs = [
  {
    icon: Building2,
    title: 'Housing Acquisition Program',
    desc: 'We identify and acquire existing multifamily rental properties — typically 10 to 200+ units — that serve low- and moderate-income residents. By purchasing these buildings and placing them in non-profit ownership, we permanently remove them from speculative markets.',
    details: [
      'Target: purpose-built rental buildings across Ontario',
      'Focus on properties at risk of renoviction or major rent increases',
      'CMHC and municipal financing partnerships',
      'Professional third-party property management',
    ],
  },
  {
    icon: Landmark,
    title: 'MURA Partnership Program',
    desc: "Working with the City of Toronto's Multi-Unit Residential Acquisition (MURA) program, we acquire properties identified by the city as critical to preserving neighbourhood affordability. MURA provides below-market financing and grants to qualified non-profit purchasers.",
    details: [
      'City of Toronto MURA program partnership',
      'Municipal contribution agreements for below-market terms',
      'Focus on neighbourhoods experiencing displacement pressure',
      'Long-term affordability covenants registered on title',
    ],
  },
  {
    icon: Handshake,
    title: 'Community Partnerships',
    desc: 'We build coalitions with municipal governments, housing authorities, community organizations, and institutional funders to scale our impact. Every acquisition is backed by a network of partners committed to long-term affordability.',
    details: [
      'Government co-investment and grant programs',
      'Community land trust collaborations',
      'Institutional and philanthropic capital partnerships',
      'Indigenous housing organization partnerships',
    ],
  },
  {
    icon: Heart,
    title: 'Resident Services & Support',
    desc: 'Housing stability is about more than four walls. We connect residents with employment resources, mental health services, financial literacy programs, and community-building initiatives — because stable housing enables stable lives.',
    details: [
      'Employment and skills training referrals',
      'Mental health and addiction support connections',
      'Seniors aging-in-place programs',
      'Community events and tenant engagement',
    ],
  },
];

export default function Programs() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-[#FAF8F5] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">Programs</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A1628] mt-3 mb-6">
              How we create lasting impact.
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Our programs are designed to address Ontario&apos;s housing crisis at multiple levels — 
              from acquiring individual buildings to partnering with government on systemic solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {programs.map((p, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 sm:p-10 border border-gray-100 hover:shadow-lg transition-all">
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1">
                  <div className="w-14 h-14 rounded-2xl bg-[#1B8A6B]/10 flex items-center justify-center mb-6">
                    <p.icon className="text-[#1B8A6B]" size={26} />
                  </div>
                  <h2 className="text-2xl font-bold text-[#0A1628] mb-4">{p.title}</h2>
                  <p className="text-gray-500 leading-relaxed text-lg">{p.desc}</p>
                </div>
                <div className="lg:w-96 bg-[#FAF8F5] rounded-xl p-6">
                  <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">Key Features</h4>
                  <ul className="space-y-3">
                    {p.details.map((d, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <FileCheck className="text-[#1B8A6B] mt-0.5 flex-shrink-0" size={16} />
                        <span className="text-sm text-gray-600">{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">Process</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">How an acquisition works</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Identify', desc: 'Properties at risk of losing affordability are identified through market analysis, government partnerships, and community referrals.' },
              { step: '02', title: 'Underwrite', desc: 'Rigorous financial analysis ensures the acquisition is sustainable — operating costs, capital needs, and long-term affordability are all modelled.' },
              { step: '03', title: 'Acquire', desc: 'Working with CMHC, municipal programs, and mission-aligned capital, we close the acquisition and register affordability covenants on title.' },
              { step: '04', title: 'Operate', desc: 'Professional property management maintains the building to institutional standards while resident services programs support tenant wellbeing.' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold text-[#1B8A6B]/30 mb-4">{s.step}</div>
                <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Home className="text-[#1B8A6B] mx-auto mb-6" size={40} />
          <h2 className="text-3xl font-bold text-[#0A1628] mb-4">Have a property to discuss?</h2>
          <p className="text-gray-500 text-lg mb-8">
            We&apos;re actively looking for multifamily properties across Ontario. 
            If you know of a building that could benefit from non-profit ownership, we&apos;d like to hear from you.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-[#1B8A6B] hover:bg-[#156B53] text-white font-semibold px-8 py-4 rounded-xl transition-all">
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
