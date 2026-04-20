import { motion } from 'motion/react';
import { CheckCircle2, ShieldCheck, Target, ThumbsUp, Users } from 'lucide-react';
import { Hero } from '../components/ui/Hero';
import { media } from '../lib/siteData';

const values = [
  {
    icon: Target,
    title: 'Precision',
    text: 'Equipment selection, unit placement and visible finishes are approached with the same care as the technical work behind them.',
  },
  {
    icon: ThumbsUp,
    title: 'Reliability',
    text: 'Clients come back because we communicate clearly, pitch practical solutions and stand by the installations after handover.',
  },
  {
    icon: Users,
    title: 'Local service',
    text: 'A hands-on team rooted in the Western Cape that understands climate demands, property types and real on-site conditions.',
  },
];

export default function About() {
  return (
    <div className="bg-warmwhite">
      <Hero
        title="About Xtreme Group"
        subtitle="Over two decades of hands-on air conditioning, AV and technical installation experience across homes, offices and commercial properties."
        image={media.technician}
        eyebrow="Built around workmanship and follow-through"
        align="center"
      />

      <section className="py-24">
        <div className="container mx-auto grid gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-12">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">Who we are</p>
            <h2 className="mb-8 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Built on trust, driven by quality, and kept sharp by real field work.
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-charcoal/68">
              <p>
                Xtreme Group has grown from a specialist air conditioning service into a broader technical installation business covering climate control, home cinema, CCTV, intercoms and related support work.
              </p>
              <p>
                The common thread is practical workmanship. We are not a quote-only operation. We plan, install, maintain and troubleshoot systems in real spaces where finish quality, routing and long-term reliability matter.
              </p>
              <p>
                That hands-on approach has built long-standing relationships with homeowners, facility managers and business owners who need a team they can call back with confidence.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              {[
                '20+ years of installation and service experience',
                'Residential, office, retail and light commercial work',
                'Support that extends beyond the initial installation',
              ].map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <CheckCircle2 size={22} className="mt-1 shrink-0 text-teal" />
                  <p className="text-charcoal/78">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src={media.teamInstallation}
              alt="Xtreme Group team on site"
              className="h-[620px] w-full rounded-[2rem] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-charcoal/60 via-charcoal/5 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] border border-white/10 bg-black/30 p-6 backdrop-blur-md">
              <div className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-light">On-site mindset</div>
              <p className="mt-3 text-sm leading-relaxed text-white/76">
                We care about route planning, bracket alignment, concealment, access and how the finished installation sits inside the room.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">What matters to us</p>
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              A simple standard: the system should perform properly and the finish should feel intentional.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="rounded-[2rem] border border-black/6 bg-white p-8 shadow-[0_18px_40px_rgba(18,20,23,0.05)]"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-charcoal text-teal-light">
                    <Icon size={28} />
                  </div>
                  <h3 className="mb-4 font-display text-2xl font-semibold">{value.title}</h3>
                  <p className="text-charcoal/64">{value.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-24 text-white">
        <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-12">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-md">
            <ShieldCheck size={34} className="text-teal-light" />
            <h3 className="mt-6 font-display text-3xl font-semibold">Why clients stay with us</h3>
            <p className="mt-4 text-white/70">
              Because the same team can quote a project, complete the installation, and return later to service, repair or extend the system.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              'Air conditioning installations and servicing',
              'Home cinema, TV and speaker integration',
              'CCTV, intercoms and access control systems',
              'Site assessments, upgrades and technical repairs',
            ].map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 text-white/82">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
