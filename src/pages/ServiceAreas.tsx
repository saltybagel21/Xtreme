import { MapPin, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/ui/Hero';
import { company, media } from '../lib/siteData';

const areas = [
  'Durbanville',
  'Bellville',
  'Brackenfell',
  'Parow',
  'Cape Town CBD',
  'Northern Suburbs',
  'Stellenbosch',
  'Paarl',
  'Malmesbury',
  'Strand',
  'Langebaan',
];

export default function ServiceAreas() {
  return (
    <div className="bg-warmwhite">
      <Hero
        title="Service Areas"
        subtitle="Premium installations, servicing and technical support for homes and businesses across Cape Town and surrounding areas."
        image={media.heroCapeTown}
        eyebrow="Western Cape coverage"
        align="center"
      />

      <section className="py-24">
        <div className="container mx-auto grid gap-16 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:px-12">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-teal">Coverage</p>
            <h2 className="mb-6 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Based in Durbanville and working across the greater Cape Town region.
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-charcoal/66">
              We service residential and commercial clients across the northern suburbs, the city and surrounding towns. If your location is nearby but not listed, it is still worth checking with us.
            </p>

            <div className="rounded-[2rem] border border-black/6 bg-white p-8 shadow-[0_18px_40px_rgba(18,20,23,0.05)]">
              <h3 className="mb-4 flex items-center font-display text-2xl font-semibold">
                <MapPin className="mr-3 text-teal" size={22} />
                Head office
              </h3>
              <p className="mb-6 text-charcoal/64">
                {company.addressLines[0]}
                <br />
                {company.addressLines[1]}
                <br />
                {company.addressLines[2]}
              </p>
              <a href={company.phoneHref} className="inline-flex items-center font-semibold text-teal transition-colors hover:text-teal-light">
                <Phone size={18} className="mr-2" />
                {company.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-black/6 bg-offwhite p-8 lg:p-10">
            <h3 className="mb-8 font-display text-3xl font-semibold">Primary coverage zones</h3>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {areas.map((area) => (
                <div key={area} className="flex items-center rounded-[1.25rem] bg-white px-4 py-4 shadow-[0_12px_30px_rgba(18,20,23,0.05)]">
                  <MapPin size={16} className="mr-3 shrink-0 text-teal/60" />
                  <span className="font-medium text-charcoal/82">{area}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-black/6 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-charcoal/60">Not sure if your area is covered? Send us your location and project type.</p>
              <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-charcoal bg-charcoal px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-all hover:bg-graphite">
                Contact us
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
