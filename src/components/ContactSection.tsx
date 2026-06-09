import React, { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle, Clock, Calendar } from "lucide-react";
import { motion } from "motion/react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    message: ""
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ id: "success" | "error"; message: string } | null>(null);

  // INJECT LOCAL BUSINESS SCHEMA MARKUP FOR SEO
  useEffect(() => {
    const schemaMarkup = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Global Waste Cleanup Fund",
      "image": "https://picsum.photos/seed/cleanupprint/600/400",
      "@id": "https://globalwaistcleanupfund.com/#organization",
      "url": "https://globalwaistcleanupfund.com",
      "telephone": "519-722-2750",
      "email": "janos.gregus@me.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Kitchener",
        "addressRegion": "ON",
        "addressCountry": "CA"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 43.4516,
        "longitude": -80.4925
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00"
      },
      "sameAs": []
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "local-business-schema";
    script.innerHTML = JSON.stringify(schemaMarkup);
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById("local-business-schema");
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus({
        id: "error",
        message: "Please fill out all required fields: Name, Email, and Message."
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus({
        id: "error",
        message: "Please provide a valid email address."
      });
      return;
    }

    setIsLoading(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus({
          id: "success",
          message: data.message
        });
        // Clear form
        setFormData({
          name: "",
          email: "",
          phone: "",
          organization: "",
          message: ""
        });
      } else {
        throw new Error(data.error || "Failed to submit Inquiry");
      }
    } catch (err: any) {
      console.error("Form error:", err);
      setSubmitStatus({
        id: "error",
        message: err.message || "An error occurred while submitting your request. Please try dialing 519-722-2750 directly."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact-container" className="py-8 font-sans max-w-7xl mx-auto px-4 md:px-8 space-y-12">
      
      {/* Intro info heading */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-250 text-emerald-700 rounded-full text-xs font-semibold uppercase tracking-wider">
          <Mail className="w-3.5 h-3.5 animate-bounce" />
          Request a consultation
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          Let's Plan Your <span className="text-emerald-600">Cleanup Partnership</span>
        </h2>
        <p className="text-slate-550 text-xs md:text-sm">
          Are you looking for certified commercial waste logistics, roll-off dumpster containers, corporate audits, or seasonal community sponsorships? Fill out our secure form or phone us directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Direct info, operating hours, and localized details */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 md:p-8 space-y-6 text-left">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight border-b border-slate-100 pb-3">
              Direct Contact Channels
            </h3>
 
            <div className="space-y-4">
              <a href="tel:519-722-2750" className="flex items-start gap-3.5 hover:text-emerald-600 transition-colors group">
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600 group-hover:border-emerald-300 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono">Immediate Phone Call</p>
                  <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">519-722-2750</p>
                  <p className="text-[10px] text-slate-500 font-medium">Toll-free across Waterloo Region</p>
                </div>
              </a>

              <a href="mailto:janos.gregus@me.com" className="flex items-start gap-3.5 hover:text-emerald-600 transition-colors group">
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600 group-hover:border-emerald-300 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono">Operations Email</p>
                  <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">janos.gregus@me.com</p>
                  <p className="text-[10px] text-slate-500 font-medium">Respond within 12 business hours</p>
                </div>
              </a>

              <div className="flex items-start gap-3.5">
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono">Waterloo Region Center</p>
                  <p className="text-sm font-bold text-slate-900">Kitchener, Ontario, Canada</p>
                  <p className="text-[10px] text-slate-500 font-medium">Locally incorporated & ESG compliant</p>
                </div>
              </div>
            </div>

            {/* Operating hours */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-550 font-medium">
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-emerald-600" /> Mon - Fri: 8 AM - 5 PM</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-emerald-600" /> Sat: Emergency only</span>
            </div>

          </div>

          {/* Interactive Simulated Map / Navigation Assist */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 text-left space-y-4 shadow-sm">
            <h4 className="text-xs font-mono font-bold text-emerald-650 uppercase tracking-wider flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> Kitchener, ON Location Context
            </h4>
            
            {/* Elegant micro map visual */}
            <div className="relative aspect-video rounded-xl bg-slate-50 border border-slate-150 overflow-hidden flex items-center justify-center p-4">
              <div className="absolute inset-x-0 inset-y-0 opacity-40 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
              <div className="relative text-center z-10 space-y-1">
                <div className="w-2.5 h-2.5 bg-emerald-600 rounded-full animate-ping mx-auto"></div>
                <div className="w-4 h-4 bg-emerald-650 rounded-full mx-auto relative -top-1.5"></div>
                <span className="text-xs font-bold text-slate-900 block">GPS coordinates</span>
                <span className="text-[10px] text-slate-550 font-mono block">Latitude: 43.4516° N | Longitude: -80.4925° W</span>
              </div>
              <div className="absolute bottom-2.5 right-2.5 bg-emerald-50 border border-emerald-150 text-emerald-700 text-[9px] px-1.5 py-0.5 rounded font-mono font-bold uppercase">
                Waterloo Transit Bound
              </div>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
              Our trucks and environmental cleanup crews operate across Kitchener, Waterloo center, Cambridge, and surrounding townships. Direct roll-off containers can be routed right to your site locations on request.
            </p>
          </div>

        </div>

        {/* Right Column: Secure Form validation and loading states */}
        <div className="lg:col-span-7 bg-white border border-slate-200 shadow-sm rounded-2xl p-6 md:p-8 text-left">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight border-b border-slate-100 pb-3">
            Secure Service Request Form
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            
            {/* Status updates */}
            {submitStatus && (
              <div className={`p-4 rounded-xl flex items-start gap-2 text-xs text-left ${
                submitStatus.id === "success" 
                  ? "bg-emerald-50 border border-emerald-250 text-emerald-800" 
                  : "bg-red-50 border border-red-200 text-red-700"
              }`}>
                {submitStatus.id === "success" ? (
                  <CheckCircle className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4.5 h-4.5 text-red-500 shrink-0 mt-0.5" />
                )}
                <span>{submitStatus.message}</span>
              </div>
            )}

            {/* Row: Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  Full Name <span className="text-emerald-600">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  required
                  disabled={isLoading}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/10 text-slate-800 rounded-xl py-2.5 px-4 focus:outline-none placeholder-slate-400 text-xs text-left transition font-medium"
                  id="contact-name"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  Email Address <span className="text-emerald-600">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. name@company.com"
                  required
                  disabled={isLoading}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/10 text-slate-800 rounded-xl py-2.5 px-4 focus:outline-none placeholder-slate-400 text-xs text-left transition font-medium"
                  id="contact-email"
                />
              </div>
            </div>

            {/* Row: Phone and Organization */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 519-000-0000"
                  disabled={isLoading}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/10 text-slate-805 rounded-xl py-2.5 px-4 focus:outline-none placeholder-slate-400 text-xs text-left transition font-medium"
                  id="contact-phone"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Organization / Business (Optional)
                </label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="e.g. Waterloo Retail Group"
                  disabled={isLoading}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/10 text-slate-805 rounded-xl py-2.5 px-4 focus:outline-none placeholder-slate-400 text-xs text-left transition font-medium"
                  id="contact-organization"
                />
              </div>
            </div>

            {/* Message Area */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                Your Environmental Inquiry <span className="text-emerald-600">*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Detail your request (e.g. Schedule commercial pickup, volunteer sponsorship inquiry, construction debris quote, etc.)"
                required
                rows={4}
                disabled={isLoading}
                className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/10 text-slate-805 rounded-xl py-2.5 px-4 focus:outline-none placeholder-slate-400 text-xs text-left transition resize-none font-medium"
                id="contact-message"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-5 bg-emerald-600 hover:bg-emerald-705 disabled:bg-slate-200 text-white disabled:text-slate-405 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md shadow-emerald-600/10 flex items-center justify-center gap-2 cursor-pointer active:scale-97"
              id="btn-contact-submit"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Submitting Inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Consultation Request</span>
                </>
              )}
            </button>

            <p className="text-[10px] text-slate-400 text-center font-mono pt-2">
              🔒 SSL Encrypted • Data stored securely in accordance with local PIPEDA standards.
            </p>

          </form>
        </div>

      </div>

    </section>
  );
}
