import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { Hero } from '../components/ui/Hero';
import { company, media } from '../lib/siteData';

export default function Contact() {
  return (
    <div className="bg-warmwhite">
      <Hero
        title="Contact Us"
        subtitle="Tell us what you need and we’ll help with a quote, technical assessment, installation booking or service request."
        image={media.heroContact}
        eyebrow="Quotes, service calls and project enquiries"
        overlayOpacity={0.76}
      />

      <section className="py-24">
        <div className="container mx-auto grid gap-16 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">Get in touch</p>
            <h2 className="mb-8 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Reach out directly and we’ll point you to the right next step.
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-charcoal/66">
              Whether it is an urgent breakdown, an installation quote or a broader technical project, we respond quickly and work out the right path from there.
            </p>

            <div className="space-y-6">
              {[
                { icon: Phone, title: 'Call us', value: company.phoneDisplay, href: company.phoneHref },
                { icon: MessageCircle, title: 'WhatsApp', value: company.phoneDisplay, href: company.whatsappHref },
                { icon: Mail, title: 'Email', value: company.email, href: company.emailHref },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <a key={item.title} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="group flex items-start rounded-[1.75rem] border border-black/6 bg-white p-6 shadow-[0_18px_40px_rgba(18,20,23,0.05)] transition-transform hover:-translate-y-1">
                    <div className="mr-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-charcoal text-teal-light transition-colors group-hover:bg-teal group-hover:text-white">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h4 className="mb-1 font-display text-2xl font-semibold">{item.title}</h4>
                      <p className="text-charcoal/64">{item.value}</p>
                    </div>
                  </a>
                );
              })}

              <div className="flex items-start rounded-[1.75rem] border border-black/6 bg-white p-6 shadow-[0_18px_40px_rgba(18,20,23,0.05)]">
                <div className="mr-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-charcoal text-teal-light">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="mb-1 font-display text-2xl font-semibold">Office</h4>
                  <p className="text-charcoal/64">
                    {company.addressLines[0]}
                    <br />
                    {company.addressLines[1]}
                    <br />
                    {company.addressLines[2]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-black/6 bg-white p-10 shadow-[0_24px_60px_rgba(18,20,23,0.07)] lg:p-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">Request a quote</p>
            <h3 className="mb-8 font-display text-3xl font-semibold">Project details</h3>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-charcoal/70">Name</label>
                  <input type="text" className="w-full rounded-xl border border-black/10 bg-offwhite px-4 py-3 transition-all focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20" placeholder="Your full name" />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-charcoal/70">Phone</label>
                  <input type="tel" className="w-full rounded-xl border border-black/10 bg-offwhite px-4 py-3 transition-all focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20" placeholder="Best contact number" />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-charcoal/70">Email</label>
                <input type="email" className="w-full rounded-xl border border-black/10 bg-offwhite px-4 py-3 transition-all focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20" placeholder="Email address" />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-charcoal/70">Service type</label>
                <select className="w-full rounded-xl border border-black/10 bg-offwhite px-4 py-3 text-charcoal transition-all focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20">
                  <option>Air Conditioning - New Install</option>
                  <option>Air Conditioning - Service or Repair</option>
                  <option>Home Cinema & AV</option>
                  <option>CCTV & Security</option>
                  <option>Other Technical Request</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-charcoal/70">Message</label>
                <textarea rows={5} className="w-full resize-none rounded-xl border border-black/10 bg-offwhite px-4 py-3 transition-all focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20" placeholder="Tell us about the site, the service you need and your location." />
              </div>

              <button type="submit" className="inline-flex w-full items-center justify-center rounded-xl border border-teal bg-teal py-4 font-semibold text-white transition-all hover:bg-teal-light">
                Send enquiry
                <Send size={18} className="ml-2" />
              </button>
              <p className="text-center text-sm text-charcoal/46">We aim to respond to all enquiries within 24 hours.</p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
