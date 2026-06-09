import { useState } from "react";
import { CASE_STUDIES } from "../data";
import { CaseStudy } from "../types";
import { MapPin, Calendar, CheckSquare, Sparkles, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CaseStudiesSection() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [viewState, setViewState] = useState<{ [key: string]: "before" | "after" }>({
    "grand-river": "after",
    "downtown-recycle": "after",
    "renovation-reclaim": "after"
  });

  const handleToggleView = (studyId: string, state: "before" | "after") => {
    setViewState((prev) => ({
      ...prev,
      [studyId]: state
    }));
  };

  const categories = ["all", "freshwater", "commercial", "construction"];

  const filteredStudies = activeTab === "all"
    ? CASE_STUDIES
    : CASE_STUDIES.filter((study) => study.category.toLowerCase().includes(activeTab));

  return (
    <section id="projects-section" className="py-8 font-sans max-w-7xl mx-auto px-4 md:px-8 space-y-12">
      
      {/* Informational Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-250 text-emerald-700 rounded-full text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          Stewardship Showcase
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          Projects & <span className="text-emerald-600">Case Studies</span>
        </h2>
        <p className="text-slate-550 text-xs md:text-sm">
          A physical record of restoration. Double-click or toggle the "Before" and "After" switches on each card of the gallery to inspect our environmental interventions in Waterloo Region.
        </p>
      </div>

      {/* Filter Menu */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize border transition-all cursor-pointer ${
              activeTab === cat
                ? "bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-600/10"
                : "bg-slate-50 border-slate-200 text-slate-650 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            {cat === "all" ? "All Projects" : `${cat} Remediation`}
          </button>
        ))}
      </div>

      {/* Projects List layout with Interactive Before/After toggle */}
      <div className="space-y-10">
        <AnimatePresence mode="popLayout">
          {filteredStudies.map((study) => {
            const currentView = viewState[study.id] || "after";
            
            return (
              <motion.div
                layout
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-slate-200/85 rounded-3xl p-6 md:p-8 hover:border-emerald-300 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                
                {/* 1. Left metadata column (Project Details) */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                  {/* Top content */}
                  <div className="space-y-4 text-left">
                    <span className="text-[10px] tracking-wider text-emerald-805 font-bold uppercase py-1 px-2.5 bg-emerald-50 rounded border border-emerald-100/60">
                      {study.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">{study.title}</h3>
                    
                    <div className="flex gap-4 text-xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {study.location}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-400" /> {study.duration}</span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal pt-2">
                      {study.description}
                    </p>

                    {/* Before and After comparative logs */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/60 text-xs">
                      {currentView === "before" ? (
                        <div className="space-y-2 text-left">
                          <div className="flex items-center gap-1.5 text-red-655 font-mono text-[10px] font-extrabold uppercase">
                            <AlertCircle className="w-4 h-4" /> Before State (Problem)
                          </div>
                          <p className="text-slate-600 font-normal leading-relaxed">{study.beforeDescription}</p>
                        </div>
                      ) : (
                        <div className="space-y-2 text-left">
                          <div className="flex items-center gap-1.5 text-emerald-700 font-mono text-[10px] font-extrabold uppercase">
                            <CheckSquare className="w-4 h-4" /> After Refinement (Solution)
                          </div>
                          <p className="text-slate-700 font-normal leading-relaxed">{study.afterDescription}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Measurable Results */}
                  <div className="bg-slate-50 p-4 border border-slate-200/60 rounded-xl">
                    <h4 className="text-[11px] uppercase tracking-wider text-emerald-800 font-bold mb-3">Audit Results:</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {study.stats.map((stat, idx) => (
                        <div key={idx} className="text-center md:text-left space-y-1">
                          <p className="text-base font-extrabold text-slate-900">{stat.value}</p>
                          <p className="text-[9px] text-slate-500 font-semibold leading-tight">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* 2. Right visual column (Before / After Selector) */}
                <div className="lg:col-span-7 flex flex-col justify-end space-y-4">
                  {/* Selector Toggle */}
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200/80 p-2 rounded-2xl w-full">
                    <span className="text-xs text-slate-500 font-bold pl-2">Comparative View:</span>
                    <div className="flex gap-1 bg-white border border-slate-200 p-1 rounded-xl">
                      <button
                        onClick={() => handleToggleView(study.id, "before")}
                        className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                          currentView === "before"
                            ? "bg-red-50 text-red-700 border border-red-200/50 shadow-sm"
                            : "text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        Before State
                      </button>
                      <button
                        onClick={() => handleToggleView(study.id, "after")}
                        className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                          currentView === "after"
                            ? "bg-emerald-600 text-white shadow-sm"
                            : "text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        Clean After
                      </button>
                    </div>
                  </div>

                  {/* Image render with smooth conditional overlay */}
                  <div className="relative aspect-video rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      {currentView === "before" ? (
                        <motion.img
                          key="before-img"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          src={study.beforeUrl}
                          alt="Before remediation environment"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover grayscale opacity-75 filter"
                        />
                      ) : (
                        <motion.img
                          key="after-img"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          src={study.afterUrl}
                          alt="Clean after remediation environment"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      )}
                    </AnimatePresence>

                    {/* Label Badge on Image */}
                    <div className="absolute top-4 right-4 z-10">
                      <span className={`px-2.5 py-1 text-[10px] font-mono font-bold rounded border ${
                        currentView === "before"
                          ? "bg-red-50 border-red-250 text-red-700"
                          : "bg-emerald-50 border-emerald-250 text-emerald-700"
                      }`}>
                        STATUS: {currentView.toUpperCase()}
                      </span>
                    </div>

                    {/* Environmental message */}
                    <div className="absolute bottom-4 left-4 z-10 bg-white/85 backdrop-blur-sm border border-slate-200 p-2.5 rounded-lg max-w-sm hidden sm:block shadow-sm">
                      <p className="text-[10px] text-slate-700 font-semibold leading-relaxed">
                        ★ {study.title} checked and logged in South-Western Ontario conservation registries.
                      </p>
                    </div>

                  </div>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

    </section>
  );
}
