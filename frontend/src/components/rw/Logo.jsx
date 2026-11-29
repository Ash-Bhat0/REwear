import { Link } from 'react-router-dom';

// Brand mark: the stitched red "R" with its ReWear tag, cropped from the master logo.
export const LogoMark = ({ size = 40, light = false }) => (
  <img
    src="/rewear-mark.png"
    alt=""
    aria-hidden="true"
    width={size}
    height={size}
    className={`shrink-0 rounded-xl bg-black object-cover ${light ? 'ring-1 ring-cream/25' : ''}`}
  />
);

const Logo = ({ light = false, onClick }) => (
  <Link to="/" onClick={onClick} className="flex items-center gap-2.5 shrink-0" aria-label="ReWear home">
    <LogoMark light={light} />
    <span className={`font-display text-[1.6rem] font-semibold leading-none tracking-tight ${light ? 'text-cream' : 'text-ink'}`}>
      ReWear
    </span>
  </Link>
);

export default Logo;
