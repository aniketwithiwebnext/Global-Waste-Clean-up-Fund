import { IMPACT_METRICS } from "../data";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from "recharts";
import * as Icons from "lucide-react";
import { motion } from "motion/react";

// Dynamic Icon Generator
function DynamicIcon({ name, className }: { name: string; className: string }) {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
}

export default function EnvironmentalImpact() {
  
  // High-fidelity regional statistics data
  const chartData = [
    { period: "Q1 2025", Plastics: 1200, Paperboard: 2400, Organics: 3100, Steel: 850 },
    { period: "Q2 2025", Plastics: 1650, Paperboard: 2850, Organics: 3800, Steel: 1100 },
    { period: "Q3 2025", Plastics: 1950, Paperboard: 3100, Organics: 4200, Steel: 1450 },
    { period: "Q4 2025", Plastics: 1540, Paperboard: 2900, Organics: 3500, Steel: 980 },
    { period: "Q1 2026", Plastics: 1800, Paperboard: 3300, Organics: 4500, Steel: 1200 },
    { period: "Q2 2026", Plastics: 2200, Paperboard: 3800, Organics: 5120, Steel: 1650 }
  ];

  // Colors aligned to eco-friendly scheme
  const colors = {
    Plastics: "#38bdf8", // Sky-400
    Paperboard: "#94a3b8", // Slate-400
    Organics: "#10b981", // Emerald-500
    Steel: "#fbbf24" // Amber-400
  };

  return (
    <section id="environmental-impact" className="py-8 font-sans max-w-7xl mx-auto px-4 md:px-8 space-y-12">
      
      {/* Header Info */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-250 text-emerald-700 rounded-full text-xs font-semibold uppercase tracking-wider">
          <Icons.Activity className="w-3.5 h-3.5 animate-pulse" />
          Real-time Impact Metrics
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          Our Measured <span className="text-emerald-650">Ecological Achievements</span>
        </h2>
        <p className="text-slate-500 text-xs md:text-sm animate-fade-in">
          A transparent representation of raw material volumes diverted from Local Waterloo Region landfills. Checked, audited, and compiled quarterly by third-party municipal advisors.
        </p>
      </div>

      {/* Grid of Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        {IMPACT_METRICS.map((metric, idx) => (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.4 }}
            className="p-6 rounded-2xl bg-white border border-slate-205 shadow-sm flex flex-col justify-between hover:border-emerald-300 transition-all duration-300"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider">Metric ID: {metric.id}</span>
                <div className="p-2 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600">
                  <DynamicIcon name={metric.icon} className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-baseline gap-1.5 pt-2">
                <span className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">{metric.value}</span>
                {metric.unit && (
                  <span className="text-xs font-mono font-bold text-emerald-650 uppercase">{metric.unit}</span>
                )}
              </div>

              <h3 className="text-sm font-bold text-slate-900 tracking-tight pt-1">{metric.label}</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
                {metric.description}
              </p>
            </div>
            
            <div className="border-t border-slate-100 pt-3 mt-4 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>Updated: Q2 2026</span>
              <span className="text-emerald-600 font-semibold">↑ Verified positive direction</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chart Visualizer */}
      <div className="bg-white border border-slate-205 rounded-2xl p-6 md:p-8 space-y-6 shadow-sm text-left">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-900 text-lg tracking-tight">Material Diversion Trends (By Quarter)</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Quantities displayed in metric tons of processed materials.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-600">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-emerald-500"></span> Organics</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-sky-400"></span> Plastics</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-amber-400"></span> Steel</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-slate-400"></span> Paper/Greys</span>
          </div>
        </div>

        {/* Charts Container */}
        <div className="w-full h-80 md:h-96" id="impact-bar-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="period" 
                stroke="#475569" 
                fontSize={10} 
                tickLine={false}
              />
              <YAxis 
                stroke="#475569" 
                fontSize={10} 
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#ffffff", 
                  borderColor: "#cbd5e1", 
                  borderRadius: "8px",
                  color: "#0f172a",
                  fontSize: "12px",
                }} 
              />
              <Bar dataKey="Organics" fill={colors.Organics} radius={[4, 4, 0, 0]} />
              <Bar dataKey="Paperboard" fill={colors.Paperboard} radius={[4, 4, 0, 0]} />
              <Bar dataKey="Plastics" fill={colors.Plastics} radius={[4, 4, 0, 0]} />
              <Bar dataKey="Steel" fill={colors.Steel} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 text-xs leading-relaxed font-normal text-slate-600">
          <p>
            <strong className="text-emerald-600 font-bold">Organics & Green Box waste</strong> has increased following our active residential outreach programs in cooperation with local Waterloo housing groups in late 2025. Preventing food fiber from entering basic landfills prevents massive quantities of gaseous methane emissions.
          </p>
          <p>
            <strong className="text-sky-600 font-bold">Advanced heavy scrap and concrete collection</strong> aggregates scaled upwards significantly in Q1 2026 due to several local infrastructure and commercial renovation partnerships in Kitchener's Downtown tech core.
          </p>
        </div>
      </div>

    </section>
  );
}
