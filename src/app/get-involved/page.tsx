'use client';
import Link from 'next/link';
import { Heart, HandHelping, Building2, Megaphone, ArrowRight } from 'lucide-react';

const ways = [
  {
    icon: Heart,
    title: 'Donate',
    desc: 'Your contribution directly supports the acquisition and preservation of affordable housing. Every dollar helps us compete in the market and secure homes for families.',
    cta: 'Make a Donation',
    href: '/donate',
  },
  {
    icon: HandHelping,
    title: 'Volunteer',
    desc: 'We need skilled volunteers — particularly in real estate, law, accounting, community organizing, and property management. Share your expertise to help build affordable housing solutions.',
    cta: 'Contact Us to Volunteer',
    href: '/contact',
  },
  {
    icon: Building2,
    title: 'Property Referrals',
    desc: 'Know of a multifamily property that could benefit from non-profit ownership? We actively evaluate buildings across Ontario and welcome referrals from brokers, owners, and community members.',
    cta: 'Submit a Property',
    href: '/contact',
  },
  {
    icon: Megaphone,
    title: 'Advocate',
    desc: 'Support policies that fund non-profit housing acquisition, expand CMHC programs, and protect tenants from displacement. Your voice matters at every level of government.',
    cta: 'Learn How to Advocate',
    href: '/contact',
  },
];

export default function GetInvolved() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-[#FAF8F5] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">Get Involved</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A1628] mt-3 mb-6">
              Be part of the solution.
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Ontario&apos;s housing crisis won&apos;t be solved by any single organization. 
              It takes a community — of donors, volunteers, advocates, and partners — 
              working together toward a common goal.
            </p>
          </div>
        </div>
      </section>

      {/* Ways to help */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {ways.map((w, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all flex flex-col">
                <div className="w-14 h-14 rounded-2xl bg-[#1B8A6B]/10 flex items-center justify-center mb-6">
                  <w.icon className="text-[#1B8A6B]" size={26} />
                </div>
                <h2 className="text-2xl font-bold text-[#0A1628] mb-3">{w.title}</h2>
                <p className="text-gray-500 leading-relaxed mb-6 flex-1">{w.desc}</p>
                <Link href={w.href} className="inline-flex items-center gap-2 text-[#1B8A6B] font-semibold hover:underline">
                  {w.cta} <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner section */}
      <section className="py-20 bg-gradient-to-br from-[#0A1628] to-[#132240]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Institutional & Government Partners
          </h2>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            We welcome partnerships with municipalities, housing authorities, institutional investors, 
            foundations, and mission-aligned organizations. If your mandate includes affordable housing 
            preservation, let&apos;s explore how we can work together.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-[#1B8A6B] hover:bg-[#156B53] text-white font-semibold px-8 py-4 rounded-xl transition-all">
            Discuss a Partnership <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
