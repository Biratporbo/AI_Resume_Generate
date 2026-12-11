import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  SlidersHorizontal,
  BarChart3,
  Zap,
  ShieldCheck,
  Cpu,
  Check,
  ArrowUpRight
} from "lucide-react";

const servicesList = [
  {
    title: "AI Resume Generator",
    tag: "Generation",
    icon: Sparkles,
    desc: "Instantly generate a professional resume using advanced AI models trained on thousands of hiring patterns.",
    bullets: [
      "Smart formatting & layout optimization",
      "ATS-friendly keyword integration",
      "Multiple resume styles"
    ]
  },
  {
    title: "Smart Resume Editor",
    tag: "Customization",
    icon: SlidersHorizontal,
    desc: "Edit every element of your resume with an intuitive interface powered by real-time improvement suggestions.",
    bullets: [
      "Structured section editing",
      "AI writing enhancements",
      "Auto-grammar optimization"
    ]
  },
  {
    title: "Resume Analytics",
    tag: "Diagnostics",
    icon: BarChart3,
    desc: "Get insights about how your resume performs, what’s missing, and how to boost your hiring chances.",
    bullets: [
      "ATS score breakdown",
      "Keyword match analysis",
      "Improvement suggestions"
    ]
  }
];

const platformBenefits = [
  {
    title: "Ultra-fast",
    icon: Zap,
    desc: "Generate a complete, structured resume draft in seconds."
  },
  {
    title: "ATS-optimized",
    icon: ShieldCheck,
    desc: "Ensures your resume passes modern ATS scanning systems."
  },
  {
    title: "AI-enhanced",
    icon: Cpu,
    desc: "AI refines your writing and elevates professional clarity."
  }
];

function Services() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#08080a] text-[#aeaac0] font-body-system overflow-hidden selection:bg-[#ab8ff1] selection:text-[#08080a]">
      {/* ================= HERO HEADER ================= */}
      <section className="relative py-24 px-5 border-b border-[#aeaac0]/15">
        <div
          className="pointer-events-none absolute left-1/2 bottom-[-120px] -translate-x-1/2 w-[760px] h-[360px] rounded-full blur-[130px] opacity-35"
          style={{
            background: "radial-gradient(circle, rgb(142, 108, 228), rgb(114, 79, 201) 55%, transparent 80%)"
          }}
        />

        <div className="relative z-10 max-w-[1200px] mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2.5 bg-[#08080a] border border-[#aeaac0]/40 rounded-[3px] px-[10px] py-[5px] text-[13px] font-medium text-[#aeaac0] tracking-[-0.01em] mb-7">
            <span className="w-1 h-1 rounded-full bg-[#ab8ff1]" />
            <span>Quantum Catalyst • Services</span>
          </div>

          <h1 className="font-display-grotesk font-medium text-[40px] sm:text-[54px] lg:text-[64px] leading-[0.99] tracking-[-0.063em] text-[#dad7de] max-w-3xl">
            Our services
          </h1>

          <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.4] tracking-[-0.01em] text-[#aeaac0] max-w-2xl">
            Empower your career journey with AI-driven resume and placement tools designed for modern job seekers aiming for speed, clarity, and ATS-friendly results.
          </p>
        </div>
      </section>

      {/* ================= SERVICES GRID ================= */}
      <section className="py-[96px] px-5 bg-[#0d0d12] border-b border-[#aeaac0]/15">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-3 gap-[20px]">
            {servicesList.map((service) => {
              const IconComp = service.icon;
              return (
                <div
                  key={service.title}
                  className="bg-[#17171c] hover:bg-[#25252d] border border-[#aeaac0]/20 hover:border-[#aeaac0]/35 rounded-[10px] p-[30px] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-9 h-9 rounded-[3px] border border-[#aeaac0]/25 bg-[#0d0d12] flex items-center justify-center text-[#8b8e9c]">
                        <IconComp className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                      <span className="rounded-[3px] border border-[#aeaac0]/25 bg-[#08080a] px-[8px] py-[3px] text-[12px] font-medium text-[#8b8e9c]">
                        {service.tag}
                      </span>
                    </div>

                    <h2 className="font-display-grotesk font-medium text-[26px] leading-[1] tracking-[-0.03em] text-[#dad7de]">
                      {service.title}
                    </h2>

                    <p className="mt-3 text-[15px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
                      {service.desc}
                    </p>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-[#aeaac0]/10 space-y-2.5 text-[14px] text-[#aeaac0]">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2.5">
                        <Check className="w-3.5 h-3.5 text-[#ab8ff1] shrink-0" strokeWidth={1.5} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE OUR PLATFORM ================= */}
      <section className="py-[96px] px-5 bg-[#08080a] border-b border-[#aeaac0]/15">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
            <h2 className="font-display-grotesk font-medium text-[36px] sm:text-[48px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
              Why choose our platform?
            </h2>
            <p className="text-[18px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
              We combine structure, intelligence, and automation to give you a resume that stands out—whether you&apos;re a fresher, experienced engineer, or switching roles.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-[20px]">
            {platformBenefits.map((benefit) => {
              const IconComp = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="bg-[#17171c] border border-[#aeaac0]/20 rounded-[10px] p-[30px]"
                >
                  <div className="w-9 h-9 rounded-[3px] border border-[#aeaac0]/25 bg-[#0d0d12] flex items-center justify-center text-[#ab8ff1] mb-6">
                    <IconComp className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display-grotesk font-medium text-[26px] leading-[1] tracking-[-0.03em] text-[#dad7de] mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-[15px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="relative py-[100px] px-5 bg-[#0d0d12]">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[280px] rounded-full blur-[130px] opacity-25"
          style={{
            background: "radial-gradient(circle, rgb(142, 108, 228), rgb(114, 79, 201) 60%, transparent 80%)"
          }}
        />

        <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
          <h2 className="font-display-grotesk font-medium text-[36px] sm:text-[48px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
            Ready to begin?
          </h2>
          <p className="mt-4 text-[18px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
            Start generating your professional resume with Quantum Catalyst&apos;s AI Resume Builder.
          </p>

          <button
            onClick={() => navigate("/generate-resume")}
            className="mt-8 inline-flex items-center gap-2 bg-[#dad7de] hover:bg-[#dad7de]/90 text-[#08080a] rounded-[3px] px-[16px] py-[10px] text-[14px] font-medium tracking-[-0.01em] shadow-[0_-1px_0_0_#31313a] transition-opacity"
          >
            <span>Get Started</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default Services;
