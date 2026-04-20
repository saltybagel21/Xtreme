import { ReactNode } from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { company } from '../../lib/siteData';

interface HeroProps {
  title: ReactNode;
  subtitle: string;
  image: string;
  eyebrow?: string;
  align?: 'left' | 'center';
  overlayOpacity?: number;
}

export function Hero({
  title,
  subtitle,
  image,
  eyebrow = 'Cape Town climate, security and AV specialists',
  align = 'left',
  overlayOpacity = 0.5,
}: HeroProps) {
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden pt-24">
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={image}
          alt="Hero Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-charcoal" style={{ opacity: overlayOpacity }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(42,154,191,0.28),transparent_30%),linear-gradient(180deg,rgba(18,20,23,0.2),rgba(18,20,23,0.92))]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
      </div>

      <div className={cn(
        "container relative z-10 mx-auto px-6 pb-14 lg:px-12 lg:pb-18",
        align === 'center' ? 'text-center' : ''
      )}>
        <div className={cn("max-w-3xl", align === 'center' && "mx-auto")}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className={cn(
              "mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/78 backdrop-blur-md",
              align === 'center' && 'mx-auto'
            )}
          >
            <span className="h-2 w-2 rounded-full bg-teal-light" />
            {eyebrow}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-7xl font-display font-semibold text-white leading-[1.1] tracking-tight mb-8"
          >
            {title}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={cn(
              "mb-10 max-w-2xl text-lg leading-relaxed text-white/78 md:text-xl",
              align === 'center' && 'mx-auto'
            )}
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className={cn(
              "flex flex-col gap-4 sm:flex-row",
              align === 'center' && "justify-center"
            )}
          >
            <Link
              to="/contact"
              className="group flex items-center justify-center rounded-full border border-teal bg-teal px-8 py-4 font-medium text-white transition-all hover:bg-teal-light"
            >
              Request a Quote
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={company.phoneHref}
              className="flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-4 font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              <PhoneCall size={18} className="mr-2" />
              Call {company.phoneDisplay}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className={cn(
              "mt-12 grid max-w-2xl grid-cols-2 gap-3 text-left text-white md:grid-cols-3",
              align === 'center' && 'mx-auto'
            )}
          >
            {[
              ['20+', 'Years installing and maintaining systems'],
              ['Cape Town', 'Residential and commercial coverage'],
              ['One team', 'Aircon, AV, security and service support'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-black/15 px-4 py-4 backdrop-blur-md">
                <div className="text-2xl font-display font-semibold">{value}</div>
                <div className="mt-1 text-sm leading-snug text-white/68">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
