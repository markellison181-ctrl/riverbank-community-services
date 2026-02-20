'use client';
import { Target, Eye, Shield, Users, Award, BookOpen } from 'lucide-react';

const values = [
  { icon: Shield, title: 'Accountability', desc: 'Transparent governance, responsible stewardship of public and private funds, and measurable outcomes for every dollar invested.' },
  { icon: Users, title: 'Community First', desc: 'Decisions are guided by the needs of residents and neighborhoods — not profit margins or speculative returns.' },
  { icon: Award, title: 'Excellence', desc: 'Institutional-quality asset management, best-in-class property operations, and professional standards at every level.' },
  { icon: BookOpen, title: 'Collaboration', desc: 'We work alongside government, private sector, and community organizations because housing solutions require collective effort.' },
];

const team = [
  {
    name: 'Board of Directors',
    desc: 'Our Board provides strategic oversight and governance, bringing together expertise in real estate, finance, law, public policy, and community development.',
    note: 'Board composition to be announced.',
  },
  {
    name: 'Advisory Council',
    desc: 'Senior leaders from the housing, financial, and non-profit sectors who provide strategic counsel on acquisitions, policy, and program design.',
    note: 'Accepting advisory applications.',
  },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-[#FAF8F5] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">About Us</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A1628] mt-3 mb-6">
              Built on the belief that housing is infrastructure.
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Riverbank Community Services was founded to address Ontario&apos;s affordable housing crisis 
              through direct action — acquiring and preserving rental housing that serves working families, 
              seniors, and individuals who are being priced out of their communities.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-10 border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-[#1B8A6B]/10 flex items-center justify-center mb-6">
                <Target className="text-[#1B8A6B]" size={26} />
              </div>
              <h2 className="text-2xl font-bold text-[#0A1628] mb-4">Our Mission</h2>
              <p className="text-gray-500 leading-relaxed">
                To acquire, preserve, and create affordable rental housing across Ontario — removing 
                housing from speculative markets and placing it in permanent non-profit ownership for 
                the benefit of current and future residents.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-10 border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-[#C8A45C]/10 flex items-center justify-center mb-6">
                <Eye className="text-[#C8A45C]" size={26} />
              </div>
              <h2 className="text-2xl font-bold text-[#0A1628] mb-4">Our Vision</h2>
              <p className="text-gray-500 leading-relaxed">
                An Ontario where every person has access to safe, stable, affordable housing — 
                where communities thrive because their residents can afford to stay, grow, and 
                contribute to the places they call home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">The Crisis</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-6">
              Ontario&apos;s housing crisis demands new solutions.
            </h2>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed text-left">
              <p>
                Over the past decade, institutional investors and speculative buyers have acquired 
                thousands of affordable rental units across Ontario — often followed by aggressive 
                rent increases, renovictions, and displacement of long-term tenants.
              </p>
              <p>
                Meanwhile, government-funded housing construction cannot keep pace with demand. 
                The waitlist for social housing in Toronto alone exceeds <strong className="text-white">80,000 households</strong>. 
                Average rents have increased by over <strong className="text-white">40%</strong> since 2019.
              </p>
              <p>
                Riverbank Community Services takes a different approach: rather than waiting for 
                new supply, we <strong className="text-white">acquire existing housing stock</strong> and 
                convert it to permanent non-profit ownership — immediately preserving affordability 
                for residents while removing units from speculative markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">Our Values</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1628] mt-3">
              What guides our work
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#1B8A6B]/10 mb-5">
                  <v.icon className="text-[#1B8A6B]" size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#0A1628] mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Governance */}
      <section id="team" className="py-20 bg-gradient-to-b from-white to-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">Leadership</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1628] mt-3">
              Governance & Team
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100">
                <h3 className="text-xl font-bold text-[#0A1628] mb-3">{t.name}</h3>
                <p className="text-gray-500 leading-relaxed mb-4">{t.desc}</p>
                <span className="text-sm text-[#1B8A6B] font-medium">{t.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
