import { motion } from "motion/react";
import { Target, Leaf, Heart, Recycle, Award, CheckCircle, Users } from "lucide-react";

export default function AboutUs() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      desc: "To coordinate high-efficiency waste logistics, mobilize corporate and community volunteer groups, and directly finance major ecosystem cleanups. Our focus is preserving natural water networks and restoring public green spaces in Ontario.",
      color: "border-emerald-200 text-emerald-600"
    },
    {
      icon: Leaf,
      title: "Sustainability Vision",
      desc: "We envision a zero-waste region where all household and commercial outputs are systematically separated, recycled, or composted. We seek to protect the Grand River watershed from chemical runoff and scrap pollution.",
      color: "border-sky-200 text-sky-600"
    },
    {
      icon: Heart,
      title: "Community Involvement",
      desc: "Active citizen stewardship is the lifeblood of our initiatives. By providing local cohorts with free cleanup kits, education, and heavy logistical support, we convert environmental anxiety into immediate, measurable action.",
      color: "border-teal-200 text-teal-600"
    },
    {
      icon: Recycle,
      title: "Responsible Management",
      desc: "We prioritize local circular resource salvage. We ensure that 100% of construction, electronic, and organic materials handled by our partners are diverted from basic landfills into licensed, certified reprocessing channels.",
      color: "border-emerald-200 text-emerald-600"
    }
  ];

  const corePillars = [
    "Fully compliant with Ontario EPA regulations and Waterloo Region waste rules.",
    "Integrated satellite coordinates tracking for remote forest dump zones.",
    "Direct partnerships with metal aggregate crushers and compost utilities.",
    "Bilingual support and multi-district school cleanup campaigns."
  ];

  const teamMembers = [
    {
      name: "Janos Gregus",
      role: "Founder & Chief Environmental Strategist",
      bio: "An active Kitchener conservationist directing regional cleanup programs and strategic stakeholder negotiations.",
      avatar: "https://picsum.photos/seed/janosgregus/200/200"
    },
    {
      name: "Helen Ross",
      role: "Head of Logistics & Diversion Operations",
      bio: "Oversees Commercial and Construction debris segregation, ensuring prompt roll-off transit and maximum recycling rates.",
      avatar: "https://picsum.photos/seed/helenross/200/200"
    },
    {
      name: "Dr. Arthur Pendelton",
      role: "Senior Sustainability Consultant",
      bio: "Leads zero-waste advisory councils for corporative offices, conducting thorough waste stream diagnostics and audits.",
      avatar: "https://picsum.photos/seed/arthurpen/200/200"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-16 py-8 font-sans max-w-7xl mx-auto px-4 md:px-8"
      id="about-us-container"
    >
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-50 border border-emerald-200/50 text-emerald-700 rounded-full text-xs font-semibold uppercase tracking-wider">
          <Award className="w-3.5 h-3.5" />
          Who We Are
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-2">
          Global Waste <span className="text-emerald-600">Cleanup Fund</span>
        </h2>
        <p className="text-slate-550 text-sm md:text-base leading-relaxed">
          Operating directly out of Kitchener, Ontario, we combine professional commercial sorting logistics with grass-roots civic non-profit funding to achieve massive environmental restorations.
        </p>
      </div>

      {/* Grid of Values */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {values.map((v, idx) => (
          <div
            key={idx}
            className="p-6 md:p-8 rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-600/5 transition-all duration-300 space-y-4 text-left"
          >
            <div className={`p-3 bg-slate-50 inline-flex rounded-xl border ${v.color}`}>
              <v.icon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">{v.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">{v.desc}</p>
          </div>
        ))}
      </div>

      {/* Commitments & Pillars split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white rounded-3xl border border-slate-250/70 p-8 md:p-12 shadow-sm text-left">
        <div className="space-y-6">
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Our Certified Commitment to South-Western Ontario
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed font-normal">
            Waste isn't simply an eye-sore; it alters soil pH, poisons shallow wells, and damages animal reproductive cycles. We don't just dump garbage. We verify the destination of every fiber, aggregate, and plastic polymers we load.
          </p>
          <div className="space-y-3">
            {corePillars.map((p, idx) => (
              <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative rounded-2xl overflow-hidden aspect-video border border-slate-200 shadow-xl">
          <img
            src="https://picsum.photos/seed/cleanupwoods/800/600"
            alt="Eco woods cleanup forest"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Team section */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1 text-emerald-600 font-bold text-xs uppercase">
            <Users className="w-3.5 h-3.5" />
            Kitchener Stewardship Board
          </div>
          <h3 className="text-xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            Meet the Pioneers of Our Fund
          </h3>
          <p className="text-xs text-slate-500 max-w-xl mx-auto">
            Our directors unite decades of corporate waste routing, non-profit planning, and ecological sciences in Waterloo Region.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 text-center flex flex-col items-center hover:border-emerald-300 hover:shadow-md transition-all group"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-emerald-100 group-hover:border-emerald-600 transition-colors">
                <img
                  src={member.avatar}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{member.name}</h4>
              <p className="text-[11px] font-bold text-emerald-600 mb-2.5">{member.role}</p>
              <p className="text-xs text-slate-500 leading-relaxed font-normal">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

    </motion.div>
  );
}
