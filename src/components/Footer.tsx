import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B8A6B] to-[#22A57F] flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <div>
                <span className="font-semibold text-lg block leading-tight">Riverbank</span>
                <span className="text-gray-400 text-xs block leading-tight">Community Services</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Preserving and creating affordable housing across Ontario communities.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Organization</h4>
            <div className="space-y-3">
              <Link href="/about" className="block text-gray-400 hover:text-white text-sm transition-colors">About Us</Link>
              <Link href="/about#team" className="block text-gray-400 hover:text-white text-sm transition-colors">Our Team</Link>
              <Link href="/about#governance" className="block text-gray-400 hover:text-white text-sm transition-colors">Governance</Link>
              <Link href="/contact" className="block text-gray-400 hover:text-white text-sm transition-colors">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Programs</h4>
            <div className="space-y-3">
              <Link href="/programs" className="block text-gray-400 hover:text-white text-sm transition-colors">Housing Acquisition</Link>
              <Link href="/programs" className="block text-gray-400 hover:text-white text-sm transition-colors">Community Partnerships</Link>
              <Link href="/programs" className="block text-gray-400 hover:text-white text-sm transition-colors">Resident Services</Link>
              <Link href="/impact" className="block text-gray-400 hover:text-white text-sm transition-colors">Our Impact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Get Involved</h4>
            <div className="space-y-3">
              <Link href="/donate" className="block text-gray-400 hover:text-white text-sm transition-colors">Donate</Link>
              <Link href="/get-involved" className="block text-gray-400 hover:text-white text-sm transition-colors">Volunteer</Link>
              <Link href="/get-involved" className="block text-gray-400 hover:text-white text-sm transition-colors">Partner With Us</Link>
              <Link href="/contact" className="block text-gray-400 hover:text-white text-sm transition-colors">Media Inquiries</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Riverbank Community Services. All rights reserved.</p>
          <p className="text-gray-500 text-sm">Registered Canadian Non-Profit Organization</p>
        </div>
      </div>
    </footer>
  );
}
