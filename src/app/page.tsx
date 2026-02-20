'use client';
import Link from 'next/link';
import { ArrowRight, Building2, Users, ShieldCheck, Heart, TrendingUp, MapPin } from 'lucide-react';

const stats = [
  { value: '500+', label: 'Affordable Units Target', icon: Building2 },
  { value: '$50M+', label: 'Housing Investment Pipeline', icon: TrendingUp },
  { value: '12', label: 'Ontario Communities', icon: MapPin },
  { value: '1,000+', label: 'Residents Served', icon: Users },
];

const pillars = [
  {
    icon: Building2,
    title: 'Acquire & Preserve',
    desc: 'We acquire existing rental housing stock at risk of being lost to redevelopment or financialization, preserving affordability for current and future residents.',
  },
  {
    icon: ShieldCheck,
    title: 'Protect Communities',
    desc: 'By removing housing from speculative markets and placing it in non-profit ownership, we ensure long-term stability for tenants and neighborhoods.',
  },
  {
    icon: Heart,
    title: 'Serve Residents',
    desc: 'Beyond housing, we connect residents with wraparound supports — employment programs, mental health resources, and community building initiatives.',
  },
];

const partners = [
  'Canada Mortgage and Housing Corporation (CMHC)',
  'City of Toronto — MURA Program',
  'Ontario Ministry of Municipal Affairs and Housing',
  'Federation of Canadian Municipalities',
  'United Way Greater Toronto',
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-[#0A1628] overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#1B8A6B]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#C8A45C]/10 rounded-full blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-1.5 mb-8">
              <div className="w-2 h-2 rounded-full bg-[#1B8A6B] animate-pulse" />
              <span className="text-white/70 text-sm font-medium">Now accepting partnership applications</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Affordable housing is a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B8A6B] to-[#22A57F]">
                right
              </span>
              , not a privilege.
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl">
              Riverbank Community Services acquires, preserves, and creates affordable rental housing 
              across Ontario — ensuring families, seniors, and individuals have stable, dignified homes 
              they can afford.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/programs" className="bg-[#1B8A6B] hover:bg-[#156B53] text-white font-semibold px-8 py-4 rounded-xl transition-all text-center flex items-center justify-center gap-2">
                Our Programs <ArrowRight size={18} />
              </Link>
              <Link href="/donate" className="bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl transition-all text-center border border-white/10">
                Support Our Mission
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1B8A6B]/10 mb-3">
                  <s.icon className="text-[#1B8A6B]" size={22} />
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-[#0A1628] mb-1">{s.value}</div>
                <div className="text-sm text-gray-500 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission pillars */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">What We Do</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1628] mt-3 mb-4">
              A community-first approach to housing
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              We work at the intersection of real estate, public policy, and community development 
              to deliver housing solutions that last.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((p, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1B8A6B]/10 to-[#1B8A6B]/5 flex items-center justify-center mb-6">
                  <p.icon className="text-[#1B8A6B]" size={26} />
                </div>
                <h3 className="text-xl font-bold text-[#0A1628] mb-3">{p.title}</h3>
                <p className="text-gray-500 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#0A1628] to-[#132240]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Every home preserved is a community strengthened.
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Whether you&apos;re a government partner, a housing advocate, or someone who believes 
            in the right to affordable housing — there&apos;s a place for you here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/get-involved" className="bg-[#1B8A6B] hover:bg-[#156B53] text-white font-semibold px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2">
              Get Involved <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl transition-all border border-white/10">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">Our Partners</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1628] mt-3">
              Working with government and community
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {partners.map((p, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-xl px-6 py-4 text-sm text-gray-600 font-medium">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
