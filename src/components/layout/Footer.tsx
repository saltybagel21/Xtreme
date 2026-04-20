import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, ArrowRight } from 'lucide-react';
import { company } from '../../lib/siteData';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-16 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.18)] lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal-light">Xtreme Group</p>
              <h2 className="font-display text-3xl font-semibold leading-tight md:text-5xl">
                Clean installs, reliable service, and technical systems that feel properly finished.
              </h2>
            </div>
            <Link to="/contact" className="inline-flex items-center rounded-full border border-teal bg-teal px-6 py-3 font-semibold text-white transition-all hover:bg-teal-light">
              Start your project
              <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>

        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <Link to="/" className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/8 text-[13px] font-display font-bold uppercase tracking-[0.28em] text-white">
                XG
              </div>
              <div className="leading-none">
                <span className="block font-display text-2xl font-bold tracking-tight text-white">Xtreme</span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.32em] text-teal-light">Group</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              Premium air conditioning, audiovisual and security installation specialists serving homes and businesses across Cape Town and surrounding areas.
            </p>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-white hover:bg-teal hover:border-teal transition-colors"
            >
              <Facebook size={18} />
            </a>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-4">
              <li>
                <Link to="/air-conditioning" className="text-white/60 hover:text-teal-light transition-colors flex items-center group">
                  <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Air Conditioning
                </Link>
              </li>
              <li>
                <Link to="/home-cinema" className="text-white/60 hover:text-teal-light transition-colors flex items-center group">
                  <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Home Cinema & AV
                </Link>
              </li>
              <li>
                <Link to="/cctv-technical" className="text-white/60 hover:text-teal-light transition-colors flex items-center group">
                  <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  CCTV & Intercoms
                </Link>
              </li>
              <li>
                <Link to="/cctv-technical" className="text-white/60 hover:text-teal-light transition-colors flex items-center group">
                  <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Technical Installations
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              <li>
                <Link to="/about" className="text-white/60 hover:text-teal-light transition-colors flex items-center group">
                  <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/service-areas" className="text-white/60 hover:text-teal-light transition-colors flex items-center group">
                  <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Service Areas
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/60 hover:text-teal-light transition-colors flex items-center group">
                  <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Request Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-white/60">
                <MapPin size={20} className="shrink-0 mt-0.5 text-teal-light" />
                <span className="text-sm">{company.addressLines.join(', ')}</span>
              </li>
              <li className="flex items-center space-x-3 text-white/60">
                <Phone size={20} className="shrink-0 text-teal-light" />
                <a href={company.phoneHref} className="text-sm hover:text-teal-light transition-colors">{company.phoneDisplay}</a>
              </li>
              <li className="flex items-center space-x-3 text-white/60">
                <Mail size={20} className="shrink-0 text-teal-light" />
                <a href={company.emailHref} className="text-sm hover:text-teal-light transition-colors">{company.email}</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Xtreme Group. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Premium Installations in Cape Town & Surrounds</p>
        </div>
      </div>
    </footer>
  );
}
