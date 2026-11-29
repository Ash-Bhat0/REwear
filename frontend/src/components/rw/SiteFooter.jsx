import { Link } from 'react-router-dom';
import { BRAND, DISCLAIMER } from '../../data/site';
import Logo from './Logo';

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'Buy pre-loved', to: '/buy' },
      { label: 'Limited Edition', to: '/buy?category=Limited%20Edition' },
      { label: 'Rent occasion wear', to: '/rent' },
      { label: 'Build Your Look', to: '/build-your-look' },
    ],
  },
  {
    title: 'Sell & Create',
    links: [
      { label: 'Sell an item', to: '/sell' },
      { label: 'Upcycling', to: '/upcycling' },
      { label: 'Become a creator', to: '/contact?topic=creator' },
      { label: 'Rental partnerships', to: '/contact?topic=partner' },
    ],
  },
  {
    title: 'Trust',
    links: [
      { label: 'How it works', to: '/how-it-works' },
      { label: 'AI Trust Score', to: '/how-it-works#trust-score' },
      { label: 'City warehouses', to: '/how-it-works#warehouses' },
      { label: '7-day returns', to: '/how-it-works#returns' },
    ],
  },
  {
    title: 'ReWear',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Team', to: '/about#team' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

const SiteFooter = () => (
  <footer className="bg-wine-deep text-cream mt-auto">
    <div className="rw-container pt-16 pb-10">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo light />
          <p className="mt-5 font-display text-2xl text-cream/95 max-w-sm leading-snug">{BRAND.tagline}</p>
          <p className="mt-3 text-cream/65 max-w-sm text-[0.95rem]">{BRAND.positioning}</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-sans! text-xs! font-bold! tracking-[0.16em]! uppercase text-rose mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-[0.95rem] text-cream/80 hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <hr className="my-10 border-0 h-px bg-cream/15" />

      <div className="flex flex-col gap-4 text-sm text-cream/60">
        <p className="max-w-4xl leading-relaxed">
          <span className="rw-demo-tag mr-2 align-middle">Academic demo</span>
          {DISCLAIMER}
        </p>
        <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
          <span>© {new Date().getFullYear()} ReWear · Business Communication project</span>
          <span>Photography via Unsplash</span>
        </div>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
