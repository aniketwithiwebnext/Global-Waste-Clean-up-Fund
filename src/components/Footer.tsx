import { Recycle, Mail, Phone, MapPin, ExternalLink, ShieldCheck } from "lucide-react";

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "services", label: "Services" },
    { id: "impact", label: "Environmental Impact" },
    { id: "projects", label: "Projects / Case Studies" },
    { id: "contact", label: "Contact Us" }
  ];

  return (
    <footer className="bg-white text-slate-600 pt-16 pb-8 border-t border-slate-200/80 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Column 1: Info and Slogan */}
        <div className="space-y-4 text-left">
          <div 
            onClick={() => {
              setCurrentTab("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }} 
            className="flex items-center gap-2 cursor-pointer select-none"
          >
            <div className="p-1.5 bg-emerald-600 rounded-lg">
              <Recycle className="w-5 h-5 text-white" />
            </div>
            <span className="text-base font-extrabold text-slate-900 tracking-tight">
              Global Waste <span className="text-emerald-600">Cleanup Fund</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            A trusted eco-friendly initiative and professional waste logistics operator in Kitchener, Ontario. Committed to maximizing circular recovery and leading the community in major forest and waterway remediation projects.
          </p>
          <div className="flex items-center gap-2 pt-1 font-mono text-[10px] text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Waterloo Region Certified Partner</span>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="text-left">
          <h4 className="text-slate-900 text-sm font-bold tracking-wider uppercase mb-4">Navigation</h4>
          <ul className="space-y-2.5 text-xs text-slate-655">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => {
                    setCurrentTab(link.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-emerald-600 hover:font-bold transition-colors text-left cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="text-left">
          <h4 className="text-slate-900 text-sm font-bold tracking-wider uppercase mb-4">Contact Kitchener HQ</h4>
          <ul className="space-y-3.5 text-xs text-slate-600">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Kitchener, Ontario, Canada
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
              <a href="tel:519-722-2750" className="hover:text-emerald-600 font-semibold transition-colors">
                519-722-2750
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
              <a href="mailto:janos.gregus@me.com" className="hover:text-emerald-600 font-semibold transition-colors">
                janos.gregus@me.com
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Local Impact Info */}
        <div className="space-y-4 text-left">
          <h4 className="text-slate-900 text-sm font-bold tracking-wider uppercase mb-2">Our Stance</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Achieving structural sustainability requires local cooperation. Every ton diverted, and every volunteer hour logged near the Grand River path protects native wildlife and reduces tax expenditures.
          </p>
          <div className="p-3.5 bg-slate-50 border border-slate-205 rounded-xl">
            <div className="text-emerald-700 font-mono font-bold text-[10px] uppercase">OFFICIAL LOCAL KEYWORDS:</div>
            <p className="text-[10px] text-slate-500 mt-1 font-sans font-semibold leading-relaxed">
              Waste Management Kitchener • Waste Removal • Recycling Services Ontario • Environmental Cleanup • Commercial Waste Ontario • Community Cleanup Waterloo Region
            </p>
          </div>
        </div>

      </div>

      {/* Center Aligned Footer Text as strictly requested in guidelines */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-100 text-center space-y-3">
        <p className="text-xs text-slate-450">
          &copy; {currentYear} Global Waste Cleanup Fund. All rights reserved. Servicing Kitchener, Waterloo, Cambridge, and surrounding townships.
        </p>
        
        {/* STRICT REQUIREMENT: Developed by <a href="https://iwebnext.com" target="_blank">iWebNext</a> */}
        <p className="text-xs text-slate-500 font-medium">
          Developed by{" "}
          <a
            href="https://iwebnext.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 hover:text-emerald-750 font-bold inline-flex items-center gap-1 group transition-colors"
          >
            iWebNext
            <ExternalLink className="w-3 h-3 text-emerald-600/80 group-hover:text-emerald-750 transition-colors" />
          </a>
        </p>
      </div>
    </footer>
  );
}
