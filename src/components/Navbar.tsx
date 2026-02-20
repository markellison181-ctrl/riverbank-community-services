'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/programs', label: 'Programs' },
  { href: '/impact', label: 'Impact' },
  { href: '/get-involved', label: 'Get Involved' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B8A6B] to-[#0A1628] flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-[#0A1628] font-semibold text-lg leading-tight block">Riverbank</span>
              <span className="text-gray-500 text-xs leading-tight block">Community Services</span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <Link key={l.href} href={l.href} className="text-sm text-gray-600 hover:text-[#0A1628] transition-colors font-medium">
                {l.label}
              </Link>
            ))}
            <Link href="/donate" className="bg-[#1B8A6B] hover:bg-[#156B53] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
              Donate
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-600">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-gray-700 font-medium">
              {l.label}
            </Link>
          ))}
          <Link href="/donate" onClick={() => setOpen(false)} className="block mt-3 bg-[#1B8A6B] text-white text-center font-semibold py-3 rounded-lg">
            Donate
          </Link>
        </div>
      )}
    </nav>
  );
}
