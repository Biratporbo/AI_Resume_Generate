import React from "react";
import { Link } from "react-router-dom";
import { Rocket, Globe2, Handshake, CheckCircle2, ArrowUpRight } from "lucide-react";

const missionPillars = [
  {
    title: "Mission",
    icon: Rocket,
    text: "Deliver focused, high-craft AI career tools that turn raw experience into clear, interview-ready applications."
  },
  {
    title: "Vision",
    icon: Globe2,
    text: "Empower students and early-career builders with structured workflows that accelerate placement and career growth."
  },
  {
    title: "Values",
    icon: Handshake,
    text: "Clarity, craftsmanship, transparency, and continuous learning across every tool we ship."
  }
];

const features = [
  {
    title: "AI Resume Builder",
    tag: "Generation",
    text: "Generate structured, ATS-friendly resumes from plain-English descriptions in seconds."
  },
  {
    title: "Instant PDF Export",
    tag: "Export",
    text: "Download clean, recruiter-ready PDFs or print directly with a single click."
  },
  {
    title: "Smart Suggestions",
    tag: "Diagnostics",
    text: "Identify missing skills and refine your resume content with real-time ATS feedback."
  }
];

const testimonials = [
  {
    name: "Amit Sharma",
    role: "Software Engineer",
    company: "Google",
    quote: "This is the best resume builder I’ve ever used — clean, fast, and powerful!"
  },
  {
    name: "Priya Verma",
    role: "Product Manager",
    company: "4xl",
    quote: "The AI suggestions helped me increase interview calls drastically."
  },
  {
    name: "Rohit Das",
    role: "Data Analyst",
    company: "Amazon",
    quote: "I created a professional resume in minutes. Absolutely loved it."
  }
];

function About() {
  const date = new Date();

  return (
    <div className="min-h-screen bg-[#08080a] text-[#aeaac0] font-body-system overflow-hidden selection:bg-[#ab8ff1] selection:text-[#08080a]">
      {/* ================= HERO SECTION ================= */}
      <section className="relative py-24 px-5 border-b border-[#aeaac0]/15">
        <div
          className="pointer-events-none absolute left-1/2 bottom-[-120px] -translate-x-1/2 w-[780px] h-[380px] rounded-full blur-[130px] opacity-35"
          style={{
            background: "radial-gradient(circle, rgb(142, 108, 228), rgb(114, 79, 201) 55%, transparent 80%)"
          }}
        />

        <div className="relative z-10 max-w-[1200px] mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2.5 bg-[#08080a] border border-[#aeaac0]/40 rounded-[3px] px-[10px] py-[5px] text-[13px] font-medium text-[#aeaac0] tracking-[-0.01em] mb-7">
            <span className="w-1 h-1 rounded-full bg-[#ab8ff1]" />
            <span>About Quantum Catalyst</span>
          </div>

          <h1 className="font-display-grotesk font-medium text-[40px] sm:text-[54px] lg:text-[64px] leading-[0.99] tracking-[-0.063em] text-[#dad7de] max-w-3xl">
            Transform your resume and career prep with clarity.
          </h1>

          <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.4] tracking-[-0.01em] text-[#aeaac0] max-w-xl">
            Quantum Catalyst brings together AI resume generation, ATS diagnostics, and structured placement preparation for modern engineering candidates.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <span className="rounded-[3px] border border-[#aeaac0]/25 bg-[#0d0d12] px-3 py-1.5 text-[13px] text-[#8b8e9c] tracking-[-0.01em]">
              {date.toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric"
              })}
            </span>

            <Link
              to="/generate-resume"
              className="inline-flex items-center gap-2 bg-[#dad7de] hover:bg-[#dad7de]/90 text-[#08080a] rounded-[3px] px-[14px] py-[8px] text-[14px] font-medium tracking-[-0.01em] shadow-[0_-1px_0_0_#31313a] transition-opacity"
            >
              <span>Try AI Resume Generator</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= MISSION / VISION / VALUES ================= */}
      <section className="py-[96px] px-5 bg-[#0d0d12] border-b border-[#aeaac0]/15">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
            <h2 className="font-display-grotesk font-medium text-[36px] sm:text-[48px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
              About us
            </h2>
            <p className="text-[18px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
              Built with a monochrome discipline: less noise, sharper tools, and real outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-[20px]">
            {missionPillars.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#17171c] hover:bg-[#25252d] border border-[#aeaac0]/20 hover:border-[#aeaac0]/35 rounded-[10px] p-[30px] transition-colors"
                >
                  <div className="w-9 h-9 rounded-[3px] border border-[#aeaac0]/25 bg-[#0d0d12] flex items-center justify-center text-[#8b8e9c] mb-6">
                    <IconComp className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display-grotesk font-medium text-[26px] leading-[1] tracking-[-0.03em] text-[#dad7de] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[16px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= POWERFUL FEATURES ================= */}
      <section className="py-[96px] px-5 bg-[#08080a] border-b border-[#aeaac0]/15">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
            <h2 className="font-display-grotesk font-medium text-[36px] sm:text-[48px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
              Powerful features
            </h2>
            <p className="text-[18px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
              Focused capabilities designed to move you from draft to interview faster.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-[20px]">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-[#17171c] border border-[#aeaac0]/20 rounded-[10px] p-[30px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-9 h-9 rounded-[3px] border border-[#aeaac0]/25 bg-[#0d0d12] flex items-center justify-center text-[#ab8ff1]">
                      <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <span className="rounded-[3px] border border-[#aeaac0]/25 bg-[#08080a] px-[8px] py-[3px] text-[12px] text-[#8b8e9c]">
                      {f.tag}
                    </span>
                  </div>

                  <h3 className="font-display-grotesk font-medium text-[26px] leading-[1] tracking-[-0.03em] text-[#dad7de] mb-3">
                    {f.title}
                  </h3>
                  <p className="text-[16px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
                    {f.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-[96px] px-5 bg-[#0d0d12] border-b border-[#aeaac0]/15">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
            <h2 className="font-display-grotesk font-medium text-[36px] sm:text-[48px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
              What our users say
            </h2>
            <p className="text-[18px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
              Feedback from engineers, product managers, and analysts using Quantum Catalyst.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-[20px]">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-[#17171c] border border-[#aeaac0]/20 rounded-[10px] p-[30px] flex flex-col justify-between"
              >
                <p className="text-[16px] leading-[1.4] tracking-[-0.01em] text-[#dad7de]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 pt-4 border-t border-[#aeaac0]/10">
                  <p className="text-[14px] font-medium text-[#dad7de]">{t.name}</p>
                  <p className="text-[13px] text-[#8b8e9c] mt-0.5">
                    {t.role} at {t.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#08080a] py-12 px-5">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-[#62626f] tracking-[-0.01em]">
            © {date.getFullYear()} Quantum Catalyst. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-[14px] font-medium text-[#aeaac0]">
            <Link
              to="/services"
              className="border-b border-transparent hover:border-[#ab8ff1] hover:text-[#dad7de] transition-colors"
            >
              Services
            </Link>
            <Link
              to="/generate-resume"
              className="border-b border-transparent hover:border-[#ab8ff1] hover:text-[#dad7de] transition-colors"
            >
              AI Resume Generator
            </Link>
            <Link
              to="/contact"
              className="border-b border-transparent hover:border-[#ab8ff1] hover:text-[#dad7de] transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default About;
