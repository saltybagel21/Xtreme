import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Factory, Home as HomeIcon, PenTool, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/ui/Hero';
import { media } from '../lib/siteData';

export default function AirConditioning() {
  return (
    <div className="bg-warmwhite">
      <Hero
        title="Air Conditioning Systems"
        subtitle="Professional supply, installation, servicing and repairs for homes, offices, retail environments and specialist spaces."
        image={media.heroAircon}
        eyebrow="Cooling systems installed for comfort, efficiency and finish quality"
        align="center"
        overlayOpacity={0.58}
      />

      <section className="py-24">
        <div className="container mx-auto grid gap-16 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">What we do</p>
            <h2 className="mb-8 font-display text-4xl font-semibold leading-tight md:text-5xl">
              From first assessment to long-term maintenance, the work stays practical and tidy.
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-charcoal/68">
              <p>
                Xtreme Group supplies and installs premium air conditioning systems with attention to sizing, airflow, placement and the visual finish of each route and bracket.
              </p>
              <p>
                We also handle scheduled servicing, repairs, gas issues and component replacements so the same team can support the system long after commissioning.
              </p>
            </div>
          </div>

          <img
            src={media.airconService}
            alt="Air conditioning service and installation"
            className="h-[540px] w-full rounded-[2rem] object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      <section className="bg-offwhite py-24">
        <div className="container mx-auto grid gap-6 px-6 lg:grid-cols-2 lg:px-12">
          {[
            {
              icon: PenTool,
              title: 'Supply & installation',
              copy:
                'We assess the space, recommend the right unit and complete the installation with clean routing, neat mounting and careful commissioning.',
              items: ['Expert capacity assessment', 'Premium brand supply', 'Neat pipe and cable routing', 'Pre-installation site visits'],
            },
            {
              icon: Settings,
              title: 'Service & repairs',
              copy:
                'Regular maintenance improves lifespan and performance. We offer servicing, fault-finding, regassing and major repair support.',
              items: ['Scheduled maintenance programs', 'Leak detection and regassing', 'Compressor and component replacements', 'Filter cleaning and sanitisation'],
            },
          ].map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-[2rem] border border-black/6 bg-white p-10 shadow-[0_18px_40px_rgba(18,20,23,0.05)]"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-charcoal text-teal-light">
                  <Icon size={30} />
                </div>
                <h3 className="mb-4 font-display text-3xl font-semibold">{card.title}</h3>
                <p className="mb-8 text-charcoal/66">{card.copy}</p>
                <ul className="space-y-4">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-charcoal/78">
                      <CheckCircle2 size={18} className="mt-1 shrink-0 text-teal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="bg-charcoal py-24 text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-14 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal-light">Applications</p>
            <h2 className="font-display text-4xl font-semibold md:text-5xl">Solutions for residential and commercial environments.</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: HomeIcon,
                title: 'Residential',
                copy:
                  'Single split units, bedroom systems and larger multi-split solutions designed to stay quiet, efficient and visually balanced in the room.',
              },
              {
                icon: Factory,
                title: 'Commercial',
                copy:
                  'Cooling for offices, retail, server rooms and light commercial spaces using robust systems matched to duty cycle and access needs.',
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/8 text-teal-light">
                    <Icon size={30} />
                  </div>
                  <h3 className="mb-4 font-display text-3xl font-semibold">{item.title}</h3>
                  <p className="max-w-xl text-white/70">{item.copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto rounded-[2rem] bg-white px-6 py-12 shadow-[0_24px_60px_rgba(18,20,23,0.07)] lg:px-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">Next step</p>
              <h2 className="mb-4 font-display text-4xl font-semibold leading-tight">Looking for a quote or site assessment?</h2>
              <p className="text-lg text-charcoal/64">
                Tell us whether it is a new installation, replacement unit or repair issue and we can guide the right next move.
              </p>
            </div>
            <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-teal bg-teal px-8 py-4 font-semibold text-white transition-all hover:bg-teal-light">
              Request quote
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
