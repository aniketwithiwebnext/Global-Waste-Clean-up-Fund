import { Phone, Mail, MapPin, Recycle, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export default function Navbar({ currentTab, setCurrentTab }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "services", label: "Services" },
    { id: "impact", label: "Environmental Impact" },
    { id: "projects", label: "Projects / Case Studies" },
    { id: "contact", label: "Contact Us" }
  ];

  return (
    <header className="w-full z-45 bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 transition-all font-sans">
      {/* Top micro bar representing business details */}
      <div className="w-full bg-slate-100 text-slate-700 text-xs py-2.5 px-4 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          {/* Left contact info */}
          <div className="flex items-center gap-4 font-medium">
            <a href="tel:519-722-2750" className="flex items-center gap-1.5 hover:text-emerald-700 transition-colors">
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>519-722-2750</span>
            </a>
            <a href="mailto:janos.gregus@me.com" className="flex items-center gap-1.5 hover:text-emerald-700 transition-colors">
              <Mail className="w-3.5 h-3.5 text-emerald-600" />
              <span>janos.gregus@me.com</span>
            </a>
          </div>

          {/* Right location */}
          <div className="flex items-center gap-1.5 text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span className="font-semibold">Kitchener, Ontario, Canada</span>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center">
        {/* Brand logo */}
        <div 
          onClick={() => setCurrentTab("home")} 
          className="flex items-center gap-2.5 cursor-pointer select-none group"
        >
          <div className="p-2 bg-emerald-600 hover:bg-emerald-700 rounded-xl group-hover:rotate-12 transition-all duration-300 shadow-md shadow-emerald-600/10">
            <Recycle className="w-5.5 h-5.5 text-white" />
          </div>
          <div className="text-left">
            <span className="text-base md:text-lg font-black text-slate-900 tracking-tight flex items-center gap-1">
              Global Waste <span className="text-emerald-600">Cleanup Fund</span>
            </span>
            <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">Kitchener Environmental Stewardship</p>
          </div>
        </div>

        {/* Desktop menu */}
        <nav className="hidden lg:flex items-center gap-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentTab(item.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                currentTab === item.id
                  ? "bg-emerald-50 text-emerald-750 border border-emerald-200/50"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setCurrentTab("contact");
              window.scrollTo({ top: 9999, behavior: "smooth" });
            }}
            className="ml-3 px-4.5 py-1.8 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors shadow-lg shadow-emerald-600/20 active:scale-95 cursor-pointer"
          >
            Request Consultation
          </button>
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-600 hover:text-slate-950 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1 shadow-lg animate-in slide-in-from-top duration-300 text-left">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentTab(item.id);
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`w-full text-left px-4 py-2.5 text-xs font-bold rounded-lg transition-colors flex items-center justify-between ${
                currentTab === item.id
                  ? "bg-emerald-50 text-emerald-755 font-extrabold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <span>{item.label}</span>
              {currentTab === item.id && <span className="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>}
            </button>
          ))}
          <button
            onClick={() => {
              setCurrentTab("contact");
              setMobileMenuOpen(false);
            }}
            className="w-full mt-2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors shadow text-center block cursor-pointer"
          >
            Consultation Form
          </button>
        </div>
      )}
    </header>
  );
}
