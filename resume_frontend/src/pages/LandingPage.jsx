import React from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Gauge,
  LayoutTemplate,
  Mail,
  Compass,
  Calendar,
  FileText,
  Check,
  ArrowUpRight
} from "lucide-react";

const platformTools = [
  {
    name: "AI Resume Generator",
    tag: "Core Tool",
    desc: "Describe your background in plain English. Our backend structures it into an editable, ATS-friendly JSON resume ready for PDF export.",
    to: "/generate-resume",
    icon: Sparkles,
    cta: "Open Generator"
  },
  {
    name: "ATS Score Analyzer",
    tag: "Diagnostics",
    desc: "Upload your resume PDF to get an instant ATS compatibility score, extracted skills audit, and missing keyword alerts.",
    to: "/atsscore",
    icon: Gauge,
    cta: "Check ATS Score"
  },
  {
    name: "ATS Resume Templates",
    tag: "10+ Layouts",
    desc: "Browse single-column and two-column recruiter-tested resume templates engineered to parse cleanly through hiring software.",
    to: "/atsresumetemplates",
    icon: LayoutTemplate,
    cta: "Browse Templates"
  },
  {
    name: "Cold Email Hub",
    tag: "Outreach",
    desc: "Copy proven outreach templates for job inquiries, internship applications, alumni referrals, and post-application follow-ups.",
    to: "/coldemailhub",
    icon: Mail,
    cta: "Explore Templates"
  },
  {
    name: "Placement Roadmap",
    tag: "FY'26/27",
    desc: "Follow a 9-phase engineering placement blueprint covering DSA, OS/DBMS/CN/OOPs, projects, aptitude, and company PYQs.",
    to: "/placement-roadmap",
    icon: Compass,
    cta: "View Roadmap"
  },
  {
    name: "Internship Calendar",
    tag: "2026 India",
    desc: "Track summer and winter internship application windows, stipends, and eligibility across top tech and consulting firms.",
    to: "/internship-calendar",
    icon: Calendar,
    cta: "View Calendar"
  }
];

const targetCompanies = ["TCS", "Infosys", "Wipro", "Amazon", "Microsoft", "Flipkart"];

const evidenceStats = [
  { value: "6 Tools", label: "Integrated career & placement workflows in one workspace" },
  { value: "10+ Layouts", label: "ATS-compatible single & two-column resume templates" },
  { value: "9 Phases", label: "Structured FY'26/27 placement preparation roadmap" },
  { value: "< 60 Sec", label: "From natural-language prompt to editable resume draft" }
];

const testimonials = [
  {
    quote:
      "This AI resume tool saved me so much time! My resume looks clean, passed screening, and got me multiple interviews.",
    name: "Rohit Ansari",
    role: "Software Engineer",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    quote:
      "I love the structured templates and how easy it is to tailor every section. Highly recommend it to anyone preparing for applications.",
    name: "Ankita Jordan",
    role: "Marketing Specialist",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg"
  }
];

const LandingPage = () => {
  return (
    <div className="bg-[#08080a] text-[#aeaac0] font-body-system min-h-screen overflow-hidden selection:bg-[#ab8ff1] selection:text-[#08080a]">
      {/* ================= HERO GRADIENT BANNER ================= */}
      <section className="relative min-h-[82vh] flex flex-col items-center justify-center px-5 py-24 border-b border-[#aeaac0]/15">
        {/* WebGL Aurora Radial Gradient bleeding from lower-center */}
        <div
          className="pointer-events-none absolute left-1/2 bottom-[-140px] -translate-x-1/2 w-[900px] h-[520px] rounded-full blur-[130px] opacity-40"
          style={{
            background: "radial-gradient(circle, rgb(142, 108, 228), rgb(114, 79, 201) 55%, transparent 80%)"
          }}
        />

        <div className="relative z-10 max-w-[1200px] mx-auto text-center flex flex-col items-center">
          {/* Announcement Pill (3px radius, 4px Lavender Beam dot) */}
          <div className="inline-flex items-center gap-2.5 bg-[#08080a] border border-[#aeaac0]/40 rounded-[3px] px-[10px] py-[5px] text-[13px] font-medium text-[#aeaac0] tracking-[-0.01em] mb-8">
            <span className="w-1 h-1 rounded-full bg-[#ab8ff1]" />
            <span>Quantum Catalyst • Career &amp; Placement Platform</span>
          </div>

          {/* 64px Overused Grotesk Display Headline */}
          <h1 className="font-display-grotesk font-medium text-[40px] sm:text-[54px] lg:text-[64px] leading-[0.99] tracking-[-0.063em] text-[#dad7de] max-w-4xl">
            Turn raw experience into interview-ready applications.
          </h1>

          {/* 18px Subheading */}
          <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.4] tracking-[-0.01em] text-[#aeaac0] max-w-2xl font-normal">
            Built for engineering students and early-career candidates trying to clear ATS filters and land tech offers—uniting our AI Resume Generator, ATS Score Analyzer, templates, cold emails, and placement roadmap.
          </p>

          {/* Primary Filled Cream Button + Ghost Outlined Button */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/generate-resume"
              className="inline-flex items-center gap-2 bg-[#dad7de] hover:bg-[#dad7de]/90 text-[#08080a] rounded-[3px] px-[16px] py-[9px] text-[14px] font-medium tracking-[-0.01em] shadow-[0_-1px_0_0_#31313a] transition-opacity"
            >
              <span>Start creating free</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>

            <a
              href="#tools"
              className="inline-flex items-center gap-2 bg-transparent border border-[#8b8e9c] hover:border-[#aeaac0] text-[#aeaac0] hover:text-[#dad7de] rounded-[3px] px-[14px] py-[9px] text-[14px] font-medium tracking-[-0.01em] transition-colors"
            >
              <span>Explore all tools</span>
            </a>
          </div>
        </div>

        {/* Framed Hero Concept Preview */}
        <div className="relative z-10 w-full max-w-[1000px] mx-auto mt-16">
          <div className="bg-[#0d0d12] border border-[#aeaac0]/20 rounded-[10px] p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#aeaac0]/15">
              <div className="flex items-center gap-2 text-[13px] text-[#8b8e9c] font-mono">
                <span className="w-2 h-2 rounded-full bg-[#31313a]" />
                <span className="w-2 h-2 rounded-full bg-[#31313a]" />
                <span className="w-2 h-2 rounded-full bg-[#31313a]" />
                <span className="ml-2">quantum-catalyst / generate-resume</span>
              </div>
              <span className="rounded-[3px] border border-[#aeaac0]/30 bg-[#08080a] px-[8px] py-[3px] text-[11px] font-medium text-[#aeaac0] tracking-[-0.01em]">
                Product Concept Preview
              </span>
            </div>

            <div className="grid md:grid-cols-12 gap-5">
              <div className="md:col-span-7 bg-[#17171c] border border-[#aeaac0]/20 rounded-[10px] p-5">
                <div className="flex items-center justify-between text-[12px] text-[#8b8e9c] mb-3">
                  <span>1. Natural language input</span>
                  <span className="text-[#ab8ff1]">AI Resume Generator</span>
                </div>
                <p className="text-[14px] leading-[1.4] tracking-[-0.01em] text-[#dad7de] font-mono">
                  &ldquo;I am a Java Developer with 2 years of experience building Spring Boot microservices, MySQL/MongoDB APIs, and AWS Docker deployments...&rdquo;
                </p>
              </div>

              <div className="md:col-span-5 bg-[#17171c] border border-[#aeaac0]/20 rounded-[10px] p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[12px] text-[#8b8e9c]">
                  <span>2. Structured output</span>
                  <span className="text-[#dad7de] font-medium">92% ATS Match</span>
                </div>
                <div className="my-3">
                  <div className="text-[15px] font-medium text-[#dad7de]">Aarav Mehta</div>
                  <div className="text-[13px] text-[#8b8e9c] mt-0.5">
                    Backend Engineer • Java 21, Spring Boot, AWS
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-[3px] bg-[#25252d] overflow-hidden">
                  <div className="w-[92%] h-full bg-[#ab8ff1]" />
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-[13px] text-[#62626f] tracking-[-0.01em]">
            Concept preview illustrating Quantum Catalyst&apos;s prompt-to-resume and ATS scoring workflow.
          </p>
        </div>
      </section>

      {/* ================= SOCIAL PROOF LOGO STRIP ================= */}
      <section className="py-12 px-5 bg-[#08080a] border-b border-[#aeaac0]/15">
        <div className="max-w-[1200px] mx-auto text-center">
          <p className="text-[13px] text-[#62626f] tracking-[-0.01em] mb-5">
            Built for candidates targeting
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[#62626f] font-display-grotesk text-[20px] tracking-[-0.03em]">
            {targetCompanies.map((company) => (
              <span key={company} className="hover:text-[#8b8e9c] transition-colors">
                {company}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TOOLS SHOWCASE ================= */}
      <section id="tools" className="py-[96px] px-5 bg-[#0d0d12] border-b border-[#aeaac0]/15">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header Stack */}
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-5">
            <h2 className="font-display-grotesk font-medium text-[36px] sm:text-[48px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
              Six focused tools. Zero tab overload.
            </h2>
            <p className="text-[18px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
              Every workflow from drafting your first resume to preparing for campus and off-campus placements lives inside Quantum Catalyst.
            </p>
          </div>

          {/* 6-Card Grid (10px radius, 30px padding, Graphite #17171c) */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
            {platformTools.map((tool) => {
              const IconComp = tool.icon;
              return (
                <Link
                  key={tool.name}
                  to={tool.to}
                  className="group bg-[#17171c] hover:bg-[#25252d] border border-[#aeaac0]/20 hover:border-[#aeaac0]/40 rounded-[10px] p-[30px] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-9 h-9 rounded-[3px] border border-[#aeaac0]/25 bg-[#0d0d12] flex items-center justify-center text-[#8b8e9c] group-hover:text-[#aeaac0] transition-colors">
                        <IconComp className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                      <span className="rounded-[3px] border border-[#aeaac0]/25 bg-[#08080a] px-[8px] py-[3px] text-[12px] font-medium text-[#8b8e9c]">
                        {tool.tag}
                      </span>
                    </div>

                    <h3 className="font-display-grotesk font-medium text-[26px] leading-[1] tracking-[-0.03em] text-[#dad7de]">
                      {tool.name}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c] group-hover:text-[#aeaac0] transition-colors">
                      {tool.desc}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-[#aeaac0]/10">
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#aeaac0] group-hover:text-[#dad7de] border-b border-[#ab8ff1] group-hover:border-[#8960f0] pb-0.5 transition-colors">
                      <span>{tool.cta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURE CROPS BESIDE CLAIMS ================= */}
      <section className="py-[96px] px-5 bg-[#08080a] border-b border-[#aeaac0]/15">
        <div className="max-w-[1200px] mx-auto space-y-[96px]">
          {/* Claim 1 + Framed Crop */}
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-[3px] border border-[#aeaac0]/30 bg-[#0d0d12] px-[10px] py-[4px] text-[13px] text-[#aeaac0]">
                <span className="w-1 h-1 rounded-full bg-[#ab8ff1]" />
                <span>Claim 01 • Structured Generation</span>
              </div>

              <h2 className="font-display-grotesk font-medium text-[32px] sm:text-[40px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
                Plain-English descriptions become an editable resume in seconds.
              </h2>

              <p className="text-[16px] leading-[1.4] tracking-[-0.01em] text-[#aeaac0]">
                Write a short paragraph about your skills, internships, and projects. Our AI Resume Generator maps it into structured sections—Summary, Skills, Experience, Education, and Projects—that you can edit live before exporting.
              </p>

              <ul className="space-y-2.5 text-[14px] text-[#8b8e9c]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#ab8ff1] shrink-0" strokeWidth={1.5} />
                  <span>Auto-populates personal info, skills, experience &amp; projects</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#ab8ff1] shrink-0" strokeWidth={1.5} />
                  <span>Every generated field remains 100% editable in the form</span>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  to="/generate-resume"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#aeaac0] hover:text-[#dad7de] border-b border-[#ab8ff1] hover:border-[#8960f0] pb-0.5 transition-colors"
                >
                  <span>Try AI Resume Generator</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#0d0d12] border border-[#aeaac0]/20 rounded-[10px] p-5 sm:p-[30px]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[13px] text-[#8b8e9c]">Crop: Editable Resume Form View</span>
                  <span className="rounded-[3px] border border-[#aeaac0]/25 bg-[#08080a] px-[8px] py-[3px] text-[11px] text-[#8b8e9c]">
                    Concept UI Crop
                  </span>
                </div>

                <div className="bg-[#17171c] border border-[#aeaac0]/15 rounded-[10px] p-5 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-[3px] bg-[#08080a] border border-[#8b8e9c]/40">
                      <div className="text-[11px] text-[#62626f] uppercase">Full Name</div>
                      <div className="text-[14px] font-medium text-[#dad7de] mt-0.5">Priya Sharma</div>
                    </div>
                    <div className="p-3 rounded-[3px] bg-[#08080a] border border-[#8b8e9c]/40">
                      <div className="text-[11px] text-[#62626f] uppercase">Target Role</div>
                      <div className="text-[14px] font-medium text-[#dad7de] mt-0.5">Full-Stack Java &amp; React Developer</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-[3px] bg-[#08080a] border border-[#ab8ff1]/60">
                    <div className="text-[11px] text-[#ab8ff1] uppercase mb-1">AI-Structured Experience</div>
                    <p className="text-[13px] leading-[1.4] text-[#aeaac0]">
                      Built an Expense Management System using Spring Boot REST APIs and React.js, implementing JWT authentication and MySQL indexing for fast query performance.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[12px] text-[#62626f]">Ready for PDF export</span>
                    <span className="rounded-[3px] bg-[#dad7de] text-[#08080a] px-3 py-1.5 text-[12px] font-medium shadow-[0_-1px_0_0_#31313a]">
                      Download PDF
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Claim 2 + Framed Crop */}
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="bg-[#0d0d12] border border-[#aeaac0]/20 rounded-[10px] p-5 sm:p-[30px]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[13px] text-[#8b8e9c]">Crop: ATS Score &amp; Keyword Breakdown</span>
                  <span className="rounded-[3px] border border-[#aeaac0]/25 bg-[#08080a] px-[8px] py-[3px] text-[11px] text-[#8b8e9c]">
                    Concept UI Crop
                  </span>
                </div>

                <div className="bg-[#17171c] border border-[#aeaac0]/15 rounded-[10px] p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#aeaac0]/10">
                    <div>
                      <div className="text-[12px] text-[#8b8e9c] uppercase">ATS Compatibility</div>
                      <div className="font-display-grotesk text-[32px] leading-[1] tracking-[-0.04em] text-[#dad7de] mt-1">
                        88 / 100
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className="rounded-[3px] border border-[#aeaac0]/30 bg-[#08080a] px-2.5 py-1 text-[12px] text-[#aeaac0]">
                        Formatting: Pass
                      </span>
                      <span className="rounded-[3px] border border-[#ab8ff1]/40 bg-[#08080a] px-2.5 py-1 text-[12px] text-[#ab8ff1]">
                        14 Skills Matched
                      </span>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 text-[13px]">
                    <div className="p-3.5 rounded-[3px] bg-[#08080a] border border-[#aeaac0]/20">
                      <div className="font-medium text-[#dad7de] mb-2">Detected Keywords</div>
                      <div className="flex flex-wrap gap-1.5">
                        {["Spring Boot", "React", "REST API", "SQL", "Git"].map((k) => (
                          <span
                            key={k}
                            className="px-2 py-0.5 rounded-[3px] bg-[#17171c] border border-[#aeaac0]/20 text-[#aeaac0] text-[12px]"
                          >
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-[3px] bg-[#08080a] border border-[#ab8ff1]/30">
                      <div className="font-medium text-[#dad7de] mb-2">Suggested Additions</div>
                      <div className="flex flex-wrap gap-1.5">
                        {["CI/CD", "Unit Testing", "System Design"].map((k) => (
                          <span
                            key={k}
                            className="px-2 py-0.5 rounded-[3px] bg-[#17171c] border border-[#ab8ff1]/40 text-[#ab8ff1] text-[12px]"
                          >
                            + {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-[3px] border border-[#aeaac0]/30 bg-[#0d0d12] px-[10px] py-[4px] text-[13px] text-[#aeaac0]">
                <span className="w-1 h-1 rounded-full bg-[#ab8ff1]" />
                <span>Claim 02 • ATS Verification</span>
              </div>

              <h2 className="font-display-grotesk font-medium text-[32px] sm:text-[40px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
                Spot missing keywords before an automated filter rejects your PDF.
              </h2>

              <p className="text-[16px] leading-[1.4] tracking-[-0.01em] text-[#aeaac0]">
                Pair your generated draft with our ATS Score Analyzer and single-column ATS Resume Templates. See exactly which technical skills were extracted and what to refine before submitting.
              </p>

              <div className="pt-2 flex flex-wrap gap-6">
                <Link
                  to="/atsscore"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#aeaac0] hover:text-[#dad7de] border-b border-[#ab8ff1] hover:border-[#8960f0] pb-0.5 transition-colors"
                >
                  <span>Run ATS Score Check</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/atsresumetemplates"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#aeaac0] hover:text-[#dad7de] border-b border-[#ab8ff1] hover:border-[#8960f0] pb-0.5 transition-colors"
                >
                  <span>Browse ATS Templates</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EVIDENCE & OUTCOMES ================= */}
      <section className="py-[96px] px-5 bg-[#0d0d12] border-b border-[#aeaac0]/15">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
            <h2 className="font-display-grotesk font-medium text-[36px] sm:text-[48px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
              Built around real hiring bottlenecks.
            </h2>
            <p className="text-[18px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
              Measurable tools and candidate feedback across the Quantum Catalyst workflow.
            </p>
          </div>

          {/* 4 Evidence Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-[20px] mb-12">
            {evidenceStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#17171c] border border-[#aeaac0]/20 rounded-[10px] p-[30px]"
              >
                <div className="font-display-grotesk font-medium text-[32px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
                  {stat.value}
                </div>
                <p className="mt-3 text-[14px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* 2 Testimonials */}
          <div className="grid md:grid-cols-2 gap-[20px]">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-[#17171c] border border-[#aeaac0]/20 rounded-[10px] p-[30px] flex flex-col justify-between"
              >
                <p className="text-[16px] leading-[1.4] tracking-[-0.01em] text-[#dad7de]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3.5 mt-6 pt-5 border-t border-[#aeaac0]/10">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-[10px] object-cover border border-[#aeaac0]/25 grayscale"
                  />
                  <div>
                    <div className="text-[14px] font-medium text-[#dad7de]">{t.name}</div>
                    <div className="text-[13px] text-[#8b8e9c]">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ONE CLEAR NEXT STEP ================= */}
      <section className="relative py-[100px] px-5 bg-[#08080a]">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[300px] rounded-full blur-[130px] opacity-25"
          style={{
            background: "radial-gradient(circle, rgb(142, 108, 228), rgb(114, 79, 201) 60%, transparent 80%)"
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-[3px] border border-[#aeaac0]/30 bg-[#0d0d12] px-[10px] py-[4px] text-[13px] text-[#aeaac0] mb-6">
            <FileText className="w-3.5 h-3.5 text-[#ab8ff1]" strokeWidth={1.5} />
            <span>Next Step</span>
          </div>

          <h2 className="font-display-grotesk font-medium text-[36px] sm:text-[48px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
            Start with your resume in under a minute.
          </h2>

          <p className="mt-5 text-[18px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c] max-w-xl">
            Open the Quantum Catalyst AI Resume Generator, describe your background, and export an ATS-ready resume today.
          </p>

          <div className="mt-8">
            <Link
              to="/generate-resume"
              className="inline-flex items-center gap-2 bg-[#dad7de] hover:bg-[#dad7de]/90 text-[#08080a] rounded-[3px] px-[16px] py-[10px] text-[14px] font-medium tracking-[-0.01em] shadow-[0_-1px_0_0_#31313a] transition-opacity"
            >
              <span>Launch AI Resume Generator</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-[#aeaac0]/15 bg-[#08080a] py-12 px-5">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display-grotesk font-medium text-[20px] tracking-[-0.03em] text-[#dad7de]">
              Quantum Catalyst
            </div>
            <p className="text-[13px] text-[#62626f] mt-1">
              AI career tools, ATS diagnostics, and placement preparation for developers.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium text-[#aeaac0]">
            <Link to="/generate-resume" className="border-b border-transparent hover:border-[#ab8ff1] hover:text-[#dad7de] transition-colors">
              AI Resume Generator
            </Link>
            <Link to="/atsscore" className="border-b border-transparent hover:border-[#ab8ff1] hover:text-[#dad7de] transition-colors">
              ATS Score
            </Link>
            <Link to="/atsresumetemplates" className="border-b border-transparent hover:border-[#ab8ff1] hover:text-[#dad7de] transition-colors">
              Templates
            </Link>
            <Link to="/placement-roadmap" className="border-b border-transparent hover:border-[#ab8ff1] hover:text-[#dad7de] transition-colors">
              Placement Roadmap
            </Link>
            <Link to="/about" className="border-b border-transparent hover:border-[#ab8ff1] hover:text-[#dad7de] transition-colors">
              About
            </Link>
            <Link to="/contact" className="border-b border-transparent hover:border-[#ab8ff1] hover:text-[#dad7de] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
