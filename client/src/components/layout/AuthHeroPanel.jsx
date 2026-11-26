import { ShieldCheck, Lock, Star } from "lucide-react";

const TrustBadge = ({ icon: Icon, label, desc }) => (
  <div className="flex flex-col gap-1 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-3">
    <Icon size={18} className="text-brand-orange" />
    <span className="text-white text-xs font-medium leading-tight">{label}</span>
    {desc && <span className="text-white/60 text-[11px] leading-tight">{desc}</span>}
  </div>
);

const AuthHeroPanel = ({ headline, subtitle }) => (
  <div className="hidden lg:flex flex-col justify-between h-full bg-gradient-to-br from-brand-navy to-[#1E3A8A] p-10 xl:p-14 relative overflow-hidden">
    {/* Decorative circles */}
    <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
    <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-white/5" />

    {/* Logo */}
    <div>
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-10 h-10 bg-brand-orange rounded-xl">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
            <path d="M3 12L12 3L21 12V21H15V15H9V21H3V12Z" fill="currentColor" />
          </svg>
        </div>
        <span className="text-white font-heading font-bold text-2xl">FixIt</span>
      </div>
      <p className="text-brand-orange text-sm italic mt-1 ml-12">
        Your Home, Our Responsibility.
      </p>
    </div>

    {/* Hero graphic */}
    <div className="relative flex-1 my-8 flex items-center justify-center">
      <div className="bg-white/10 rounded-2xl p-6 w-full max-w-xs text-center border border-white/10">
        <div className="text-6xl mb-4">🏠</div>
        <p className="text-white/80 text-sm">Connecting homes with trusted professionals</p>
        {/* Service icons */}
        <div className="flex justify-center gap-3 mt-4">
          {["⚡", "🔧", "💧", "❄️"].map((emoji, i) => (
            <span
              key={i}
              className="w-9 h-9 flex items-center justify-center bg-brand-orange/20 rounded-full text-lg border border-brand-orange/30"
            >
              {emoji}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-1 text-xs text-white/60">
          <span className="text-yellow-400">★★★★★</span>
          <span>4.9/5 from 25,000+ customers</span>
        </div>
      </div>
    </div>

    {/* Copy */}
    <div>
      <h2 className="text-white font-heading font-bold text-3xl leading-tight mb-3">
        {headline}
      </h2>
      <p className="text-white/70 text-base mb-6">{subtitle}</p>

      {/* Trust badges */}
      <div className="grid grid-cols-3 gap-3">
        <TrustBadge icon={ShieldCheck} label="Verified Pros" desc="Background checked" />
        <TrustBadge icon={Lock} label="Secure Payments" desc="100% protected" />
        <TrustBadge icon={Star} label="Top Rated" desc="Avg 4.9 rating" />
      </div>
    </div>
  </div>
);

export default AuthHeroPanel;
