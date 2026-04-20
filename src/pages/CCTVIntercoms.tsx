import { motion } from 'motion/react';
import { ArrowRight, Bell, Cctv, CheckCircle2, Lock, Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/ui/Hero';
import { media } from '../lib/siteData';

export default function CCTVIntercoms() {
  return (
    <div className="bg-warmwhite">
      <Hero
        title={
          <>
            CCTV &
            <br />
            intercoms
          </>
        }
        subtitle="Security, access and communication systems installed with careful camera placement, dependable infrastructure and neat execution."
        image={media.heroSecurity}
        eyebrow="Security systems that integrate cleanly into the property"
        overlayOpacity={0.7}
      />

      <section className="py-24">
        <div className="container mx-auto grid gap-16 px-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-12">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">Security systems</p>
            <h2 className="mb-8 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Protection that performs properly without taking over the look of the site.
            </h2>
            <p className="text-lg leading-relaxed text-charcoal/68">
              A solid security installation balances placement, visibility, access and infrastructure. We install CCTV, intercom and related technical systems for homes, offices and shared properties with a focus on reliability and clean finishes.
            </p>
          </div>
          <img
            src={media.securityCameras}
            alt="Security camera and access installation"
            className="h-[540px] w-full rounded-[2rem] object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      <section className="bg-offwhite py-24">
        <div className="container mx-auto grid gap-6 px-6 md:grid-cols-2 lg:px-12">
          {[
            {
              icon: Cctv,
              title: 'CCTV surveillance',
              copy: 'HD camera systems, recording hardware and remote viewing integration with practical camera positioning and tidy cable runs.',
            },
            {
              icon: Lock,
              title: 'Intercoms & access control',
              copy: 'Audio and video intercoms, gate stations and controlled access solutions tied neatly into the entry hardware.',
            },
            {
              icon: Bell,
              title: 'PA systems',
              copy: 'Clear background music and public address systems for commercial spaces, schools and operational environments.',
            },
            {
              icon: Server,
              title: 'Infrastructure',
              copy: 'Switching, rack layouts, power backup and backend hardware positioned logically for maintenance and future changes.',
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-[2rem] border border-black/6 bg-white p-8 shadow-[0_18px_40px_rgba(18,20,23,0.05)]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-charcoal text-teal-light">
                  <Icon size={28} />
                </div>
                <h3 className="mb-4 font-display text-2xl font-semibold">{item.title}</h3>
                <p className="text-charcoal/64">{item.copy}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto overflow-hidden rounded-[2rem] bg-charcoal px-6 py-12 text-white lg:px-12 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal-light">Need an assessment?</p>
              <h2 className="mb-6 font-display text-4xl font-semibold leading-tight md:text-5xl">
                The best security layout starts with the property, not a generic package.
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-white/70">
                We can assess your entry points, camera coverage, equipment locations and cabling paths before recommending the right setup.
              </p>
              <div className="space-y-4">
                {[
                  'Professional system design',
                  'Clean, discreet installation',
                  'Reliable hardware infrastructure',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-white/82">
                    <CheckCircle2 size={18} className="text-teal-light" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="mt-10 inline-flex items-center rounded-full border border-teal bg-teal px-8 py-4 font-semibold text-white transition-all hover:bg-teal-light">
                Request assessment
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>

            <img
              src={media.intercom}
              alt="Intercom and access control detail"
              className="h-[440px] w-full rounded-[2rem] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
