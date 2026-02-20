'use client';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <section className="pt-32 pb-20 bg-gradient-to-b from-[#FAF8F5] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#1B8A6B] text-sm font-semibold uppercase tracking-wider">Contact</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A1628] mt-3 mb-6">
              Let&apos;s talk about housing.
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Whether you&apos;re a property owner, a government official, a potential partner, 
              or a community member — we&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold text-[#0A1628] mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="text-[#1B8A6B] mt-1 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Email</p>
                      <a href="mailto:info@riverbankcommunity.ca" className="text-[#1B8A6B] text-sm hover:underline">info@riverbankcommunity.ca</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="text-[#1B8A6B] mt-1 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Office</p>
                      <p className="text-gray-500 text-sm">Toronto, Ontario, Canada</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="text-[#1B8A6B] mt-1 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Phone</p>
                      <p className="text-gray-500 text-sm">Available upon request</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#FAF8F5] rounded-2xl p-6">
                <h4 className="font-bold text-[#0A1628] mb-2">For Property Inquiries</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  If you have a multifamily property you&apos;d like to discuss, please include 
                  the property address, number of units, and any relevant details in your message.
                </p>
              </div>

              <div className="bg-[#FAF8F5] rounded-2xl p-6">
                <h4 className="font-bold text-[#0A1628] mb-2">Media Inquiries</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  For press and media inquiries, please email with &quot;Media&quot; in the subject line 
                  and we&apos;ll respond within 24 hours.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-[#1B8A6B]/10 rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#1B8A6B]/20 flex items-center justify-center mx-auto mb-6">
                    <Mail className="text-[#1B8A6B]" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0A1628] mb-3">Message sent.</h3>
                  <p className="text-gray-500">We&apos;ll be in touch within 2 business days. Thank you for reaching out.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white rounded-2xl p-8 border border-gray-100 space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                      <input type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#1B8A6B]/20 focus:border-[#1B8A6B] outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                      <input type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#1B8A6B]/20 focus:border-[#1B8A6B] outline-none transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#1B8A6B]/20 focus:border-[#1B8A6B] outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Organization (optional)</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#1B8A6B]/20 focus:border-[#1B8A6B] outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Inquiry Type</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#1B8A6B]/20 focus:border-[#1B8A6B] outline-none transition-all text-gray-600">
                      <option>General Inquiry</option>
                      <option>Property Referral</option>
                      <option>Partnership Opportunity</option>
                      <option>Volunteer</option>
                      <option>Donation Question</option>
                      <option>Media / Press</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea rows={5} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#1B8A6B]/20 focus:border-[#1B8A6B] outline-none transition-all resize-none" />
                  </div>
                  <button type="submit" className="w-full bg-[#1B8A6B] hover:bg-[#156B53] text-white font-semibold py-4 rounded-xl transition-all">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
