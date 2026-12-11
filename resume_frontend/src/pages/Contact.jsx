import React, { useState } from "react";
import toast from "react-hot-toast";
import { Mail, Send, Copy, Check, ArrowUpRight } from "lucide-react";

const TARGET_EMAIL = "biratdey200311@gmail.com";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(TARGET_EMAIL);
    setCopied(true);
    toast.success("Email address copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Quantum Catalyst Contact from ${formData.name}`,
          _replyto: formData.email
        })
      });

      const result = await response.json();

      if (response.ok && (result.success === "true" || result.success === true)) {
        toast.success("Message sent! We’ll reply to your email soon.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error(result.message || "Failed to send message");
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      toast.error("Opening your mail app as fallback...");
      const subject = encodeURIComponent(`Quantum Catalyst Contact from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      window.location.href = `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#08080a] text-[#aeaac0] font-body-system py-24 px-5 overflow-hidden selection:bg-[#ab8ff1] selection:text-[#08080a]">
      {/* Subtle Unicorn Studio Aurora Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-20 -translate-x-1/2 w-[740px] h-[340px] rounded-full blur-[130px] opacity-25"
        style={{
          background: "radial-gradient(circle, rgb(142, 108, 228), rgb(114, 79, 201) 55%, transparent 80%)"
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 flex flex-col items-center">
          <div className="inline-flex items-center gap-2.5 bg-[#08080a] border border-[#aeaac0]/40 rounded-[3px] px-[10px] py-[5px] text-[13px] font-medium text-[#aeaac0] tracking-[-0.01em] mb-7">
            <span className="w-1 h-1 rounded-full bg-[#ab8ff1]" />
            <span>Quantum Catalyst • Contact</span>
          </div>

          <h1 className="font-display-grotesk font-medium text-[40px] sm:text-[54px] lg:text-[64px] leading-[0.99] tracking-[-0.063em] text-[#dad7de]">
            Contact us
          </h1>

          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
            Have questions, feedback, or collaboration ideas? Send a message directly or reach out via email.
          </p>
        </div>

        {/* Content Grid */}
        <div className="max-w-[920px] mx-auto grid md:grid-cols-12 gap-6 items-start">
          {/* Left: Direct Email Card */}
          <div className="md:col-span-5 bg-[#0d0d12] border border-[#aeaac0]/20 rounded-[10px] p-[30px] space-y-6">
            <div className="w-9 h-9 rounded-[3px] border border-[#aeaac0]/25 bg-[#17171c] flex items-center justify-center text-[#ab8ff1]">
              <Mail className="w-4 h-4" strokeWidth={1.5} />
            </div>

            <div>
              <h2 className="font-display-grotesk font-medium text-[26px] leading-[1] tracking-[-0.03em] text-[#dad7de]">
                Direct email
              </h2>
              <p className="mt-2.5 text-[14px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c]">
                All messages submitted through the form are routed directly to our inbox. You can also mail us directly anytime.
              </p>
            </div>

            <div className="p-3.5 rounded-[3px] bg-[#17171c] border border-[#aeaac0]/20 space-y-3">
              <div className="text-[12px] text-[#62626f] uppercase tracking-wider">
                Inbox address
              </div>
              <a
                href={`mailto:${TARGET_EMAIL}`}
                className="block text-[14px] font-medium text-[#dad7de] border-b border-[#ab8ff1] hover:border-[#8960f0] pb-0.5 w-fit break-all transition-colors"
              >
                {TARGET_EMAIL}
              </a>

              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={`mailto:${TARGET_EMAIL}`}
                  className="inline-flex items-center gap-1.5 bg-[#dad7de] hover:bg-[#dad7de]/90 text-[#08080a] rounded-[3px] px-3 py-1.5 text-[13px] font-medium shadow-[0_-1px_0_0_#31313a] transition-opacity"
                >
                  <span>Open mail app</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 bg-transparent border border-[#8b8e9c] hover:border-[#aeaac0] text-[#aeaac0] hover:text-[#dad7de] rounded-[3px] px-3 py-1.5 text-[13px] font-medium transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#ab8ff1]" strokeWidth={1.5} />
                  ) : (
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            <p className="text-[13px] text-[#62626f] tracking-[-0.01em]">
              Typical response time: within 24 hours.
            </p>
          </div>

          {/* Right: Contact Form Card */}
          <div className="md:col-span-7 bg-[#0d0d12] border border-[#aeaac0]/20 rounded-[10px] p-[30px]">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block mb-1.5 text-[13px] font-medium text-[#aeaac0] tracking-[-0.01em]">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={sending}
                  className="w-full px-3.5 py-2.5 bg-[#17171c] border border-[#8b8e9c]/70 focus:border-[#ab8ff1] focus:outline-none rounded-[3px] text-[14px] text-[#dad7de] placeholder-[#62626f] transition-colors"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div>
                <label className="block mb-1.5 text-[13px] font-medium text-[#aeaac0] tracking-[-0.01em]">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={sending}
                  className="w-full px-3.5 py-2.5 bg-[#17171c] border border-[#8b8e9c]/70 focus:border-[#ab8ff1] focus:outline-none rounded-[3px] text-[14px] text-[#dad7de] placeholder-[#62626f] transition-colors"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <label className="block mb-1.5 text-[13px] font-medium text-[#aeaac0] tracking-[-0.01em]">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={sending}
                  className="w-full px-3.5 py-2.5 bg-[#17171c] border border-[#8b8e9c]/70 focus:border-[#ab8ff1] focus:outline-none rounded-[3px] text-[14px] leading-[1.4] text-[#dad7de] placeholder-[#62626f] transition-colors resize-none"
                  placeholder="Write your message here..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#dad7de] hover:bg-[#dad7de]/90 disabled:opacity-50 text-[#08080a] rounded-[3px] py-2.5 px-4 text-[14px] font-medium tracking-[-0.01em] shadow-[0_-1px_0_0_#31313a] transition-opacity"
              >
                {sending ? (
                  <span className="loading loading-spinner loading-xs" />
                ) : (
                  <Send className="w-4 h-4" strokeWidth={1.5} />
                )}
                <span>{sending ? "Sending message..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
