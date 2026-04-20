import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cctv,
  MonitorPlay,
  ShieldCheck,
  ThermometerSnowflake,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/ui/Hero';
import { media } from '../lib/siteData';

const services = [
  {
    icon: ThermometerSnowflake,
    title: 'Aircon Supply & Install',
    description: 'Properly sized units, neat routing, and clean finishes for homes, offices and retail spaces.',
    link: '/air-conditioning',
    image: media.heroAircon,
  },
  {
    icon: Wrench,
    title: 'Service & Repairs',
    description: 'Fault finding, preventative maintenance, regassing and responsive support when a system goes down.',
    link: '/air-conditioning',
    image: media.airconService,
  },
  {
    icon: MonitorPlay,
    title: 'Home Cinema & AV',
    description: 'Integrated screen, speaker and cable solutions that elevate the room instead of cluttering it.',
    link: '/home-cinema',
    image: media.homeCinema,
  },
  {
    icon: Cctv,
    title: 'CCTV & Intercoms',
    description: 'Camera, access and communication systems installed with sensible layouts and dependable hardware.',
    link: '/cctv-technical',
    image: media.securityCameras,
  },
];

const process = [
  {
    step: '01',
    title: 'Assess',
    body: 'We look at the site, intended use, heat load, wiring routes and finish expectations before recommending equipment.',
  },
  {
    step: '02',
    title: 'Install',
    body: 'Our team fits and commissions the system with attention to line runs, concealment, neat mounting and safe access.',
  },
  {
    step: '03',
    title: 'Support',
    body: 'Servicing, repairs and upgrades stay with the same team, so the work remains consistent long after installation day.',
  },
];

const reviews = [
  {
    author: 'Michael B.',
    location: 'Durbanville',
    text: 'Neat, professional installation of three units in our offices. The team arrived when they said they would and the finish was excellent.',
  },
  {
    author: 'Sarah V.',
    location: 'Stellenbosch',
    text: 'Xtreme Group handled our home cinema setup and air conditioning with very clean cable management and thoughtful positioning throughout.',
  },
  {
    author: 'David L.',
    location: 'Cape Town',
    text: 'They responded quickly when our main unit stopped working in mid-summer and had us running again without unnecessary delays.',
  },
];

export default function Home() {
  return (
    <div className="bg-warmwhite">
      <Hero
        eyebrow="Air conditioning, AV and security systems"
        title={
          <>
            Technical installs
            <br />
            that look as good
            <br />
            as they perform.
          </>
        }
        subtitle="Xtreme Group delivers premium air conditioning, home cinema and security installations with clean workmanship, practical system design and responsive aftercare."
        image={media.heroInterior}
      />

      <section className="border-b border-black/5 bg-white py-6">
        <div className="container mx-auto grid gap-4 px-6 text-sm font-semibold uppercase tracking-[0.2em] text-charcoal/72 md:grid-cols-4 lg:px-12">
          {[
            '20+ years of field experience',
            'Residential and commercial projects',
            'Cape Town and surrounding areas',
            'Maintenance and repair support',
          ].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <ShieldCheck size={18} className="text-teal" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-14 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">Core services</p>
              <h2 className="max-w-3xl font-display text-4xl font-semibold leading-tight md:text-6xl">
                One technical team across cooling, entertainment and access systems.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-charcoal/64">
              From installations and servicing to AV integration and security, we handle the systems that keep homes and businesses comfortable, connected and protected.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group overflow-hidden rounded-[2rem] border border-black/6 bg-white shadow-[0_20px_60px_rgba(18,20,23,0.06)]"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/8 to-transparent" />
                    <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white backdrop-blur-md">
                      <Icon size={24} />
                    </div>
                  </div>
                  <div className="p-7">
                    <h3 className="mb-3 font-display text-2xl font-semibold">{service.title}</h3>
                    <p className="mb-6 text-sm leading-relaxed text-charcoal/62">{service.description}</p>
                    <Link to={service.link} className="inline-flex items-center text-sm font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:text-teal">
                      Explore service
                      <ChevronRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-charcoal py-24 text-white">
        <div className="container mx-auto grid gap-16 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden rounded-[2rem] border border-white/10"
            >
              <img
                src={media.teamInstallation}
                alt="Xtreme Group technical installation work"
                className="h-[620px] w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-transparent" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 18, y: 18 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.45 }}
              className="absolute -bottom-8 right-0 max-w-xs rounded-[1.75rem] border border-white/10 bg-white/8 p-6 backdrop-blur-md md:right-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-light">Workmanship</p>
              <p className="mt-3 text-sm leading-relaxed text-white/74">
                Every route, bracket, cable and outdoor position is considered so the final result feels deliberate rather than added on.
              </p>
            </motion.div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal-light">Why clients return</p>
            <h2 className="mb-8 max-w-2xl font-display text-4xl font-semibold leading-tight md:text-6xl">
              Trusted for the details most people only notice after the installers leave.
            </h2>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/68">
              Xtreme Group is built around practical experience, neat execution and support that does not disappear once the job is complete.
            </p>

            <div className="space-y-5">
              {[
                'Neat site work with sensible placement and concealed routing where possible',
                'Recommendations based on performance and use, not generic package deals',
                'Responsive service support for maintenance, breakdowns and upgrades',
                'A consistent team across air conditioning, AV, CCTV and intercom projects',
              ].map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <CheckCircle2 size={22} className="mt-1 shrink-0 text-teal-light" />
                  <p className="text-white/82">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">How we work</p>
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              A tighter process means cleaner installations and fewer surprises.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-[2rem] border border-black/6 bg-offwhite p-8"
              >
                <div className="mb-6 text-sm font-semibold uppercase tracking-[0.28em] text-teal">{item.step}</div>
                <h3 className="mb-4 font-display text-3xl font-semibold">{item.title}</h3>
                <p className="text-charcoal/66">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-24">
        <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-12">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">Featured environments</p>
            <h2 className="mb-6 font-display text-4xl font-semibold leading-tight md:text-5xl">
              From boardrooms to media rooms, the right system should fit the space.
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-charcoal/66">
              We design around room use, ambient heat, acoustics and access requirements so the equipment feels suited to the environment instead of overlaid on it.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['Residential cooling', 'Bedrooms, lounges, whole-home multi-split systems'],
                ['Office climate control', 'Reception areas, open-plan offices and server rooms'],
                ['AV integration', 'Media walls, projector rooms and multi-room audio'],
                ['Security coverage', 'Camera networks, intercoms, gates and access control'],
              ].map(([title, body]) => (
                <div key={title} className="rounded-[1.5rem] bg-white p-5 shadow-[0_18px_40px_rgba(18,20,23,0.05)]">
                  <h3 className="mb-2 font-display text-xl font-semibold">{title}</h3>
                  <p className="text-sm leading-relaxed text-charcoal/62">{body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-[1.05fr_0.95fr]">
            <img
              src={media.officeComfort}
              alt="Comfortable commercial installation environment"
              className="h-[420px] w-full rounded-[2rem] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="grid gap-5">
              <img
                src={media.theaterDetail}
                alt="Detailed AV installation"
                className="h-[200px] w-full rounded-[2rem] object-cover"
                referrerPolicy="no-referrer"
              />
              <img
                src={media.intercom}
                alt="Intercom access control detail"
                className="h-[200px] w-full rounded-[2rem] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">Client feedback</p>
            <h2 className="font-display text-4xl font-semibold md:text-5xl">What people say after the job is done.</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review, idx) => (
              <motion.div
                key={review.author}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-[2rem] border border-black/6 bg-white p-8 shadow-[0_16px_40px_rgba(18,20,23,0.05)]"
              >
                <div className="mb-6 flex text-teal">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <p className="mb-8 text-lg leading-relaxed text-charcoal/74">"{review.text}"</p>
                <div className="text-sm uppercase tracking-[0.18em] text-charcoal/48">{review.location}</div>
                <div className="mt-2 font-display text-2xl font-semibold">{review.author}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-charcoal py-28 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -left-32 top-0 h-[30rem] w-[30rem] rounded-full bg-teal blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[24rem] w-[24rem] rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="container relative z-10 mx-auto px-6 text-center lg:px-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal-light">Ready when you are</p>
          <h2 className="mx-auto mb-6 max-w-4xl font-display text-4xl font-semibold leading-tight md:text-6xl">
            Let's turn the next installation into something that feels properly considered.
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-white/70">
            From new units and service work to integrated AV and security systems, we can assess the site and quote the right approach.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-teal bg-teal px-10 py-5 text-lg font-semibold text-white transition-all hover:bg-teal-light">
              Request a quote
              <ArrowRight size={20} className="ml-2" />
            </Link>
            <Link to="/service-areas" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-10 py-5 text-lg font-semibold text-white transition-all hover:bg-white/10">
              View service areas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
