import React, { useState } from "react";
import { Link } from "react-router-dom";

const placementHubLinks = [
  { to: "/internship-calendar", label: "Internship Calendar" },
  { to: "/placement-roadmap", label: "Placement Roadmap" },
  { to: "/ultimate-developer-playlists", label: "Developer Playlists" },
  { to: "/github-repos", label: "GitHub Repos" },
  { to: "/dsa-hub", label: "DSA Hub" },
  { to: "/system-design", label: "System Design" },
  { to: "/interview-material", label: "Interview Material" },
  { to: "/guidelines", label: "Guidelines" }
];

const resumeToolkitLinks = [
  { to: "/atsscore", label: "ATS Score Checker" },
  { to: "/atsresumetemplates", label: "ATS Resume Templates" },
  { to: "/coldemailhub", label: "Cold Email Hub" }
];

function Navbar() {
  const [openModal, setOpenModal] = useState(false);

  const closeMenu = (e) => {
    const details = e.currentTarget.closest("details");
    if (details) {
      details.removeAttribute("open");
    }
    if (document.activeElement) {
      document.activeElement.blur();
    }
  };

  return (
    <>
      <header className="w-full bg-[#08080a] border-b border-[#aeaac0]/15 font-body-system">
        <div className="navbar max-w-[1200px] mx-auto px-4 sm:px-5 py-3">
          {/* Left: Mobile Menu + Wordmark */}
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                aria-label="Open navigation menu"
                className="btn btn-ghost lg:hidden rounded-[3px] border border-[#aeaac0]/20 hover:bg-[#17171c] text-[#aeaac0] mr-2 px-2.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h8m-8 6h16" />
                </svg>
              </div>

              {/* Mobile Menu */}
              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content bg-[#0d0d12] border border-[#aeaac0]/25 rounded-[10px] z-50 mt-3 w-64 p-2.5 text-[#aeaac0] shadow-[0_2px_4px_-1.5px_rgba(0,0,0,0.4)]"
              >
                <li>
                  <Link
                    to="/about"
                    onClick={closeMenu}
                    className="rounded-[3px] hover:bg-[#25252d] hover:text-[#dad7de] py-2 font-medium"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    onClick={closeMenu}
                    className="rounded-[3px] hover:bg-[#25252d] hover:text-[#dad7de] py-2 font-medium"
                  >
                    Services
                  </Link>
                </li>

                {/* Mobile Placement Hub */}
                <li>
                  <details>
                    <summary className="rounded-[3px] hover:bg-[#25252d] hover:text-[#dad7de] py-2 font-medium">
                      Placement Hub
                    </summary>
                    <ul className="p-1.5 bg-[#17171c] rounded-[10px] border border-[#aeaac0]/20 mt-1 space-y-0.5">
                      {placementHubLinks.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            onClick={closeMenu}
                            className="rounded-[3px] px-3 py-1.5 text-[13px] font-medium text-[#aeaac0] hover:bg-[#25252d] hover:text-[#dad7de]"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>

                {/* Mobile Resume Toolkit */}
                <li>
                  <details>
                    <summary className="rounded-[3px] hover:bg-[#25252d] hover:text-[#dad7de] py-2 font-medium">
                      Resume Toolkit
                    </summary>
                    <ul className="p-1.5 bg-[#17171c] rounded-[10px] border border-[#aeaac0]/20 mt-1 space-y-0.5">
                      {resumeToolkitLinks.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            onClick={closeMenu}
                            className="rounded-[3px] px-3 py-1.5 text-[13px] font-medium text-[#aeaac0] hover:bg-[#25252d] hover:text-[#dad7de]"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>

                <li>
                  <Link
                    to="/contact"
                    onClick={closeMenu}
                    className="rounded-[3px] hover:bg-[#25252d] hover:text-[#dad7de] py-2 font-medium"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display-grotesk font-medium text-[20px] tracking-[-0.03em] text-[#dad7de] hover:text-white transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#ab8ff1]" />
              <span>Quantum Catalyst</span>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 gap-[12px] text-[14px] font-medium tracking-[-0.01em] text-[#aeaac0]">
              <li>
                <Link
                  to="/about"
                  className="rounded-[3px] py-1.5 px-3 hover:bg-[#17171c] hover:text-[#dad7de] transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="rounded-[3px] py-1.5 px-3 hover:bg-[#17171c] hover:text-[#dad7de] transition-colors"
                >
                  Services
                </Link>
              </li>

              {/* Desktop Placement Hub */}
              <li className="relative z-50">
                <details>
                  <summary className="rounded-[3px] py-1.5 px-3 hover:bg-[#17171c] hover:text-[#dad7de] transition-colors cursor-pointer">
                    Placement Hub
                  </summary>
                  <ul className="absolute top-full left-0 mt-3 w-56 p-2 bg-[#17171c] border border-[#aeaac0]/25 rounded-[10px] shadow-[0_2px_4px_-1.5px_rgba(0,0,0,0.4)] space-y-0.5">
                    {placementHubLinks.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={closeMenu}
                          className="flex items-center px-3 py-2 rounded-[3px] text-[13px] font-medium text-[#aeaac0] hover:bg-[#25252d] hover:text-[#dad7de] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>

              {/* Desktop Resume Toolkit */}
              <li className="relative z-50">
                <details>
                  <summary className="rounded-[3px] py-1.5 px-3 hover:bg-[#17171c] hover:text-[#dad7de] transition-colors cursor-pointer">
                    Resume Toolkit
                  </summary>
                  <ul className="absolute top-full left-0 mt-3 w-56 p-2 bg-[#17171c] border border-[#aeaac0]/25 rounded-[10px] shadow-[0_2px_4px_-1.5px_rgba(0,0,0,0.4)] space-y-0.5">
                    {resumeToolkitLinks.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={closeMenu}
                          className="flex items-center px-3 py-2 rounded-[3px] text-[13px] font-medium text-[#aeaac0] hover:bg-[#25252d] hover:text-[#dad7de] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="rounded-[3px] py-1.5 px-3 hover:bg-[#17171c] hover:text-[#dad7de] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Right: Primary Filled Cream CTA + Ghost Login Button */}
          <div className="navbar-end gap-2.5">
            <Link
              to="/generate-resume"
              className="hidden sm:inline-flex items-center bg-[#dad7de] hover:bg-[#dad7de]/90 text-[#08080a] rounded-[3px] px-[14px] py-[7px] text-[14px] font-medium tracking-[-0.01em] shadow-[0_-1px_0_0_#31313a] transition-opacity"
            >
              Start creating
            </Link>

            <button
              onClick={() => setOpenModal(true)}
              className="bg-transparent border border-[#8b8e9c] hover:border-[#aeaac0] text-[#aeaac0] hover:text-[#dad7de] rounded-[3px] px-[12px] py-[7px] text-[14px] font-medium tracking-[-0.01em] transition-colors"
            >
              Login
            </button>
          </div>
        </div>
      </header>

      {/* ---------- LOGIN MODAL ---------- */}
      {openModal && (
        <div className="fixed inset-0 bg-[#08080a]/85 backdrop-blur-sm flex items-center justify-center z-[100] font-body-system">
          <div className="bg-[#0d0d12] text-[#aeaac0] p-[30px] rounded-[10px] w-full max-w-md border border-[#aeaac0]/25 shadow-[0_2px_4px_-1.5px_rgba(0,0,0,0.4)] relative mx-4">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 rounded-[3px] border border-[#aeaac0]/30 bg-[#08080a] px-[8px] py-[3px] text-[12px] text-[#aeaac0] mb-3">
                <span className="w-1 h-1 rounded-full bg-[#ab8ff1]" />
                <span>Quantum Catalyst</span>
              </div>
              <h2 className="font-display-grotesk font-medium text-[32px] leading-[1] tracking-[-0.04em] text-[#dad7de]">
                Welcome back
              </h2>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setOpenModal(false);
              }}
              className="space-y-4"
            >
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-[#17171c] border border-[#8b8e9c] focus:border-[#ab8ff1] focus:outline-none rounded-[3px] px-3.5 py-2.5 text-[14px] text-[#dad7de] placeholder-[#62626f] transition-colors"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full bg-[#17171c] border border-[#8b8e9c] focus:border-[#ab8ff1] focus:outline-none rounded-[3px] px-3.5 py-2.5 text-[14px] text-[#dad7de] placeholder-[#62626f] transition-colors"
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full bg-[#17171c] border border-[#8b8e9c] focus:border-[#ab8ff1] focus:outline-none rounded-[3px] px-3.5 py-2.5 text-[14px] text-[#dad7de] placeholder-[#62626f] transition-colors"
              />

              <button
                type="submit"
                className="w-full bg-[#dad7de] hover:bg-[#dad7de]/90 text-[#08080a] rounded-[3px] py-2.5 text-[14px] font-medium tracking-[-0.01em] shadow-[0_-1px_0_0_#31313a] transition-opacity mt-2"
              >
                Sign in
              </button>
            </form>

            <button
              onClick={() => setOpenModal(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 text-[#8b8e9c] hover:text-[#dad7de] transition-colors p-1.5 rounded-[3px]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
