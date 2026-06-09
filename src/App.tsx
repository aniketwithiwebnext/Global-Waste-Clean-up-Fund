import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronUp, 
  ArrowRight, 
  Star, 
  CheckCircle, 
  Phone, 
  Recycle, 
  Award, 
  TrendingUp, 
  Users 
} from "lucide-react";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AboutUs from "./components/AboutUs";
import ServicesSection from "./components/ServicesSection";
import EnvironmentalImpact from "./components/EnvironmentalImpact";
import CaseStudiesSection from "./components/CaseStudiesSection";
import ContactSection from "./components/ContactSection";
import ThreeDSection from "./components/ThreeDSection";
import AIChatbot from "./components/AIChatbot";

// Data
import { TESTIMONIALS } from "./data";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scrolling to show the scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConsultationClick = () => {
    setCurrentTab("contact");
    setTimeout(() => {
      const contactEl = document.getElementById("contact-container");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-emerald-500/20 selection:text-emerald-900">
      
      {/* 1. STICKY HEADER / MICRO BAR */}
      <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* 2. DYNAMIC MAIN TAB RENDERING VIEW */}
      <main className="flex-grow pt-4">
        <AnimatePresence mode="wait">
          
          {/* HOME TAB */}
          {currentTab === "home" && (
            <motion.div
              key="tab-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-16"
            >
              
              {/* Premium Hero Section */}
              <section id="hero-section" className="relative overflow-hidden py-24 px-4 md:px-8 border-b border-slate-200/80">
                {/* Visual generated background panel with soft glow overlay */}
                <div className="absolute inset-0 z-0">
                  <img
                    src="/src/assets/images/hero_cleanup_1780963555716.png"
                    alt="Sustainable clean park in Ontario grid"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-45 scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/85 to-emerald-900/60 z-10"></div>
                  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-emerald-950/20 to-transparent"></div>
                </div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 text-left">
                  {/* Left Hero Context */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 rounded-full mb-6 w-fit">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span className="text-xs font-bold uppercase tracking-widest text-emerald-50">Serving Kitchener & Ontario</span>
                    </div>
                    
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                      Creating Cleaner Communities <br/>
                      <span className="text-emerald-400">for a Sustainable Future</span>
                    </h1>

                    <p className="text-emerald-50/80 text-sm md:text-base leading-relaxed max-w-2xl font-normal">
                      The Global Waste Cleanup Fund is an environmentally focused service provider coordinating certified waste collections, eco-friendly recycling systems, corporate audits, and direct forest restorations around Southern Ontario.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-2">
                      <button
                        onClick={handleConsultationClick}
                        className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-lg shadow-xl shadow-emerald-600/30 hover:bg-emerald-700 transition-colors cursor-pointer flex items-center gap-2 text-sm"
                      >
                        <span>Request Consultation</span>
                        <ArrowRight className="w-4 h-4 text-emerald-100" />
                      </button>
                      <button
                        onClick={() => {
                          setCurrentTab("contact");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="px-8 py-3 border border-white/40 text-white font-bold rounded-lg hover:bg-white/10 transition-colors cursor-pointer text-sm"
                      >
                        Contact Us
                      </button>
                    </div>

                    {/* Micro statistical badges */}
                    <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/20 font-sans">
                      <div className="text-left space-y-1">
                        <p className="text-2xl md:text-3xl font-extrabold text-emerald-400">4.8M+</p>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-slate-300">Tons Diverted</p>
                      </div>
                      <div className="text-left space-y-1">
                        <p className="text-2xl md:text-3xl font-extrabold text-emerald-400">1,200</p>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-slate-300">Local Projects</p>
                      </div>
                      <div className="text-left space-y-1">
                        <p className="text-2xl md:text-3xl font-extrabold text-emerald-400">98%</p>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-slate-300">Recycling Rate</p>
                      </div>
                    </div>

                  </div>

                  {/* Right Hero Image Card */}
                  <div className="lg:col-span-5 relative hidden lg:block">
                    <div className="p-4 bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden group">
                      <img
                        src="/src/assets/images/hero_cleanup_1780963555716.png"
                        alt="Local ecosystem stewardship card"
                        referrerPolicy="no-referrer"
                        className="w-full object-cover rounded-2xl aspect-square border border-white/20 filter brightness-95 group-hover:scale-102 transition-transform duration-500"
                      />
                      <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md border border-slate-200 shadow-lg p-3 rounded-2xl flex items-center gap-2.5">
                        <div className="p-2 bg-emerald-100 rounded-xl">
                          <Award className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div className="text-left">
                          <p className="text-[10px] uppercase font-mono font-bold text-slate-500">Stewardship rating</p>
                          <p className="text-xs font-black text-slate-900">Level A Platinum</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* SECTION: WHY CHOOSE US - Environmental values */}
              <section className="max-w-7xl mx-auto px-4 md:px-8 text-left space-y-10 pt-4">
                <div className="text-center md:text-left space-y-2">
                  <div className="inline-block text-emerald-600 font-bold tracking-wider text-xs uppercase">★ Core Principles</div>
                  <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Why Choose Our Cleanup Fund?</h2>
                  <p className="text-slate-500 text-xs md:text-sm max-w-xl">
                    We bridge professional waste transport networks with local non-profit stewardship to maximize eco-recovery and local public health.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-3.5 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-600/5 transition duration-300">
                    <div className="p-2.5 bg-emerald-50 text-emerald-600 inline-block rounded-xl">
                      <Award className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 tracking-tight uppercase">Local Presence & Expertise</h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
                      Deeply rooted in Kitchener, Ontario, we understand Waterloo Region’s specific container rules and wildlife regulations.
                    </p>
                  </div>

                  <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-3.5 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-600/5 transition duration-300">
                    <div className="p-2.5 bg-emerald-50 text-emerald-600 inline-block rounded-xl">
                      <Recycle className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 tracking-tight uppercase">Certified Zero-Waste Standards</h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
                      Every ounce of scrap drywall, structural metals, and office plastics are tracked and audited for true ESG reporting.
                    </p>
                  </div>

                  <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-3.5 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-600/5 transition duration-300">
                    <div className="p-2.5 bg-emerald-50 text-emerald-600 inline-block rounded-xl">
                      <Users className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 tracking-tight uppercase">Mobilized Stewardship</h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
                      We gather, train, and equip thousands of civic group volunteers to clean up ravines and delicate freshwater creek sides.
                    </p>
                  </div>

                  <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-3.5 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-600/5 transition duration-300">
                    <div className="p-2.5 bg-emerald-50 text-emerald-600 inline-block rounded-xl">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 tracking-tight uppercase">Quantifiably Proven Outcomes</h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
                      View checked, real-time metrics showing diverted tons and methane prevention directly inside our interactive dashboards.
                    </p>
                  </div>
                </div>
              </section>

              {/* INTERACTIVE 3D SECTION IN COFFEE-ECO PALETTE */}
              <ThreeDSection />

              {/* QUICK SERVICES PREVIEW GRID */}
              <section className="bg-white border-y border-slate-200 py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
                  <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
                    <div className="text-left space-y-2">
                      <span className="text-emerald-600 font-bold tracking-wider text-xs uppercase">★ Diversified Portfolios</span>
                      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Full-Spectrum Eco Logistics</h2>
                      <p className="text-xs text-slate-500">We offer specialized programs matching residential, business, and council parameters.</p>
                    </div>
                    <button
                      onClick={() => {
                        setCurrentTab("services");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="px-5 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-950 font-bold border border-emerald-200 rounded-xl flex items-center gap-1.5 cursor-pointer active:scale-97 transition"
                    >
                      <span>Explore Services Suite</span>
                      <ArrowRight className="w-4 h-4 text-emerald-600" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-4 text-left hover:border-emerald-300 hover:shadow-md transition">
                      <div className="p-2.5 bg-emerald-100 text-emerald-700 inline-block rounded-lg shrink-0">
                        <Recycle className="w-4.5 h-4.5" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 tracking-tight uppercase">Advanced Recycling Bins</h3>
                      <p className="text-xs text-slate-500 font-normal leading-relaxed">Grey-box and municipal organic recycling routines maximizing residential circular outputs.</p>
                    </div>

                    <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-4 text-left hover:border-emerald-300 hover:shadow-md transition">
                      <div className="p-2.5 bg-emerald-100 text-emerald-700 inline-block rounded-lg shrink-0">
                        <TrendingUp className="w-4.5 h-4.5" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 tracking-tight uppercase">Eco-Remediation Audits</h3>
                      <p className="text-xs text-slate-500 font-normal leading-relaxed">Corporate ESG and packaging audits helping offices eliminate single-use plastics.</p>
                    </div>

                    <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-4 text-left hover:border-emerald-300 hover:shadow-md transition">
                      <div className="p-2.5 bg-emerald-100 text-emerald-700 inline-block rounded-lg shrink-0">
                        <Users className="w-4.5 h-4.5" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 tracking-tight uppercase">Community Sponsorships</h3>
                      <p className="text-xs text-slate-500 font-normal leading-relaxed">Free cleanup packs (biodegradable bags, pickers, gloves) supplied to volunteer cohorts.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* TESTIMONIALS SLIDER SECTION */}
              <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
                <div className="text-center space-y-2">
                  <span className="text-emerald-600 font-bold tracking-wider text-xs uppercase">★ Client Testimonials</span>
                  <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">What Our Kitchener Says</h2>
                  <p className="text-slate-500 text-xs md:text-sm max-w-xl mx-auto max-w-lg">
                    We take immense pride in preserving Waterloo Region. Read authentic logs and reviews from our local commercial and community partners.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TESTIMONIALS.map((t) => (
                    <div
                      key={t.id}
                      className="bg-white border border-slate-200 rounded-2xl p-6 text-left flex flex-col justify-between hover:scale-101 hover:shadow-lg hover:shadow-slate-100 transition-all duration-300 space-y-4"
                    >
                      <div className="space-y-3">
                        {/* Rating stars */}
                        <div className="flex gap-1">
                          {[...Array(t.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                          ))}
                        </div>
                        <p className="text-xs text-slate-600 italic font-normal leading-relaxed">
                          "{t.message}"
                        </p>
                      </div>

                      <div className="border-t border-slate-100 pt-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200/60 text-xs text-emerald-750 font-mono font-bold uppercase select-none">
                          {t.name.split(" ").map(w => w[0]).join("")}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">{t.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono">{t.role} • {t.organization}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* CTA SECURE SECTION HEADER */}
              <section className="bg-white border border-slate-200 rounded-3xl max-w-7xl mx-auto px-6 py-12 md:p-14 text-center relative overflow-hidden shadow-lg shadow-slate-100">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px]"></div>
                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                  <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">Let’s secure your waste management contract</h3>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                    Contact our Kitchener environmental hub directly. Request a fast corporate visual waste audit or order heavy-duty roll-off boxes for construction or home renovation debris.
                  </p>
                  <button
                    onClick={handleConsultationClick}
                    className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-emerald-600/20 transition-all active:scale-95 inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Request Free Consultation</span>
                    <ArrowRight className="w-4 h-4 text-emerald-100" />
                  </button>
                </div>
              </section>

            </motion.div>
          )}

          {/* ABOUT TAB */}
          {currentTab === "about" && <AboutUs />}

          {/* SERVICES TAB */}
          {currentTab === "services" && <ServicesSection onSelectContact={handleConsultationClick} />}

          {/* ENVIRONMENTAL IMPACT TAB */}
          {currentTab === "impact" && <EnvironmentalImpact />}

          {/* CASE STUDIES TAB */}
          {currentTab === "projects" && <CaseStudiesSection />}

          {/* CONTACT TAB */}
          {currentTab === "contact" && <ContactSection />}

        </AnimatePresence>
      </main>

      {/* 3. POLISHED FOOTER SECTION */}
      <Footer setCurrentTab={setCurrentTab} />

      {/* 4. FLOATING AI CHATBOT WIDGET */}
      <AIChatbot />

      {/* 5. FLOATING SCROLL-TO-TOP CHIP WITH HOVER ANIMATION */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 left-6 p-3 bg-slate-900/90 hover:bg-slate-800 text-emerald-400 border border-slate-800 hover:border-slate-700 rounded-full shadow-2xl transition-all hover:scale-115 active:scale-90 z-40 cursor-pointer"
          id="btn-scroll-top"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}
