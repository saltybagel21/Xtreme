import { motion } from 'motion/react';
import { ArrowRight, Cable, CheckCircle2, MonitorPlay, Speaker } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/ui/Hero';
import { media } from '../lib/siteData';

export default function HomeCinema() {
  return (
    <div className="bg-warmwhite">
      <Hero
        title={
          <>
            Home cinema &
            <br />
            audio visual
          </>
        }
        subtitle="Integrated entertainment spaces with proper speaker placement, clean cable management and equipment layouts that suit the room."
        image={media.heroCinema}
        eyebrow="Entertainment systems installed to feel built in"
        overlayOpacity={0.66}
      />

      <section className="py-24">
        <div className="container mx-auto grid gap-16 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-12">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">Bespoke AV</p>
            <h2 className="mb-8 font-display text-4xl font-semibold leading-tight md:text-5xl">
              The room should feel elevated, not filled with gear.
            </h2>
            <p className="text-lg leading-relaxed text-charcoal/68">
              Great home cinema work is more than screen size. It is about viewing distance, speaker balance, concealment, control and how cleanly the installation sits inside the architecture of the room.
            </p>
          </div>
          <img
            src={media.homeCinema}
            alt="Premium home cinema installation"
            className="h-[540px] w-full rounded-[2rem] object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      <section className="bg-offwhite py-24">
        <div className="container mx-auto grid gap-6 px-6 md:grid-cols-3 lg:px-12">
          {[
            {
              icon: MonitorPlay,
              title: 'Visual precision',
              copy: 'TV mounting, projector installation and screen positioning planned around the actual room and sightlines.',
            },
            {
              icon: Speaker,
              title: 'Acoustic immersion',
              copy: 'Soundbar, ceiling speaker and surround layouts matched to room size and how the space is used day to day.',
            },
            {
              icon: Cable,
              title: 'Clean integration',
              copy: 'Concealed cabling, tidy rack positions and hardware choices that keep the finished room looking calm.',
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

      <section className="bg-charcoal py-24 text-white">
        <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal-light">Installation scope</p>
            <h2 className="mb-8 font-display text-4xl font-semibold leading-tight md:text-5xl">Engineering your entertainment setup properly from the start.</h2>
            <ul className="space-y-5">
              {[
                'TV and projector installations',
                'Soundbar, subwoofer and surround system integration',
                'Multi-room audio planning and setup',
                'Professional wire chasing and concealment',
              ].map((item) => (
                <li key={item} className="flex items-start gap-4 text-white/82">
                  <CheckCircle2 size={20} className="mt-1 shrink-0 text-teal-light" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="mt-10 inline-flex items-center rounded-full border border-teal bg-teal px-8 py-4 font-semibold text-white transition-all hover:bg-teal-light">
              Discuss your project
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>

          <div className="grid gap-5">
            <img
              src={media.theaterDetail}
              alt="AV installation detail"
              className="h-[280px] w-full rounded-[2rem] object-cover"
              referrerPolicy="no-referrer"
            />
            <img
              src={media.officeComfort}
              alt="Integrated entertainment and living environment"
              className="h-[280px] w-full rounded-[2rem] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
