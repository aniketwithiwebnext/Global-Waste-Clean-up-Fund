import { useState } from "react";
import { SERVICES } from "../data";
import { Service } from "../types";
import * as Icons from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Dynamic Icon Renderer
function DynamicIcon({ name, className }: { name: string; className: string }) {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
}

interface ServicesSectionProps {
  onSelectContact: () => void;
}

export default function ServicesSection({ onSelectContact }: ServicesSectionProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const categories = ["All", "Residential", "Commercial", "Municipal", "Non-Profit", "Consulting"];

  const filteredServices = SERVICES.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeCategory === "All") return matchesSearch;
    return service.category === activeCategory && matchesSearch;
  });

  return (
    <section id="services-section" className="py-8 font-sans max-w-7xl mx-auto px-4 md:px-8 space-y-12">
      
      {/* Header and explanation intro */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-250 text-emerald-700 rounded-full text-xs font-semibold uppercase tracking-wider">
          <Icons.Wrench className="w-3.5 h-3.5" />
          Our Professional Solutions
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          Certified <span className="text-emerald-600">Environmental Services</span>
        </h2>
        <p className="text-slate-500 text-xs md:text-sm">
          We combine reliable residential drop-offs, construction waste sorting, and industrial environmental programs under one unified municipal framework in Waterloo Region.
        </p>
      </div>

      {/* Control panel: Search and categories */}
      <div className="p-5 bg-white border border-slate-200/80 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        
        {/* Search bar */}
        <div className="relative w-full md:w-80">
          <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search services (e.g. 'Recycle')"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500/45 text-xs text-slate-800 rounded-xl py-2.5 pl-10 pr-4 focus:outline-none placeholder-slate-400 transition-colors"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600"
            >
              <Icons.X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto justify-start md:justify-end">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 cursor-pointer border ${
                activeCategory === cat
                  ? "bg-emerald-600 border-emerald-500 text-white shadow-sm"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid with micro animation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service) => {
            const isExpanded = expandedCard === service.id;
            return (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="bg-white border border-slate-200 hover:border-emerald-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                
                {/* Visual Header */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-800 text-[10px] uppercase font-bold rounded-md border border-emerald-100">
                      {service.category}
                    </span>
                    <span className="text-[10px] text-emerald-650 font-bold font-mono">
                      {service.impact}
                    </span>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600">
                      <DynamicIcon name={service.icon} className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base tracking-tight">{service.name}</h3>
                      <p className="text-slate-400 text-[11px] font-mono mt-0.5">Kitchener, ON Logistics</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {service.description}
                  </p>

                  {/* Interactive expanded breakdown */}
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-4 border-t border-slate-100 space-y-4"
                    >
                      {/* Benefits */}
                      <div>
                        <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-widest mb-2 flex items-center gap-1">
                          <Icons.PlusCircle className="w-3.5 h-3.5 text-emerald-600" /> Core Benefits
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {service.benefits.map((b, i) => (
                            <li key={i} className="flex gap-2 items-start text-left">
                              <span className="text-emerald-600 select-none shrink-0">•</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Process of work */}
                      <div>
                        <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 flex items-center gap-1">
                          <Icons.Play className="w-3.5 h-3.5" /> Working Process
                        </h4>
                        <ol className="space-y-1.5 text-xs text-slate-600">
                          {service.process.map((p, i) => (
                            <li key={i} className="flex gap-2 items-start text-left">
                              <span className="font-mono text-[10px] text-emerald-700 py-0.5 px-1 bg-emerald-50 rounded shrink-0">{i + 1}</span>
                              <span className="font-normal">{p}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Footer Buttons with actions */}
                <div className="bg-slate-50/85 p-4 border-t border-slate-100 flex gap-2">
                  <button
                    onClick={() => setExpandedCard(isExpanded ? null : service.id)}
                    className="flex-1 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-bold py-2 rounded-lg transition-colors cursor-pointer text-center select-none active:scale-97"
                  >
                    {isExpanded ? "Collapse Specs" : "View Processes"}
                  </button>
                  <button
                    onClick={onSelectContact}
                    className="px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 rounded-lg transition-colors cursor-pointer select-none active:scale-97 flex items-center gap-1.5 shadow shadow-emerald-600/10"
                  >
                    <span>Request Services</span>
                    <Icons.ArrowRight className="w-3.5 h-3.5 text-emerald-100" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {filteredServices.length === 0 && (
          <div className="col-span-full bg-white border border-slate-200 p-12 text-center rounded-2xl shadow-sm">
            <Icons.AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-3" />
            <h4 className="text-slate-900 font-bold">No services matching the key search</h4>
            <p className="text-xs text-slate-500 mt-1">Please try standard terms or click "All" to clear active filters.</p>
          </div>
        )}
      </div>

    </section>
  );
}
