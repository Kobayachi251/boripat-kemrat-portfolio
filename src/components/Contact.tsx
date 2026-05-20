import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Mail, MapPin, Github, ExternalLink, MessageSquare, CheckCircle, Phone } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      return;
    }
    
    setIsSubmitting(true);
    setSubmitError(null);
    
    // Check if access key exists in env variables, fallback to your generated key
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'e8901fa2-f389-470a-9420-d1df0373e9a0';
    
    if (!accessKey) {
      // If access key is missing in development/production, we show a mock success but warn them or ask them to configure it.
      // To prevent breaking UI, we simulate sending and warn.
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setSubmitError("Email simulated! To receive real emails to kobayachi199x@gmail.com, please define VITE_WEB3FORMS_ACCESS_KEY in your Vercel or local environment variables.");
        setFormState({ name: '', email: '', subject: '', message: '' });
      }, 1000);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formState.name,
          email: formState.email,
          subject: formState.subject || `Portfolio Contact from ${formState.name}`,
          message: formState.message,
          from_name: formState.name
        })
      });

      const data = await response.json();
      if (data.success) {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormState({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setIsSuccess(false), 6000);
      } else {
        setIsSubmitting(false);
        setSubmitError(data.message || "Failed to send message. Please verify your Access Key.");
      }
    } catch (err) {
      setIsSubmitting(false);
      setSubmitError("A network error occurred. Please try again or contact via Direct Channels.");
      console.error("Web3Forms submission error:", err);
    }
  };

  const contactDetails = [
    {
      icon: Mail,
      label: 'Email',
      value: 'boripat.kem@gmail.com',
      href: 'mailto:boripat.kem@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '062-125-1512',
      href: 'tel:062-125-1512'
    },
    {
      icon: MessageSquare,
      label: 'Line ID',
      value: 'Beannnn1',
      href: 'https://line.me/ti/p/~Beannnn1'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Udon Thani, Thailand',
      href: 'https://maps.google.com/?q=Udon+Thani,+Thailand'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/Kobayachi251',
      href: 'https://github.com/Kobayachi251'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white text-[#2C1E38] relative border-t border-[#E5C9C3]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(214,162,152,0.1),transparent)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 text-[#C28C81] font-mono text-xs uppercase tracking-widest bg-[#FAF2F0] px-3 py-1 rounded-full border border-[#E5C9C3] shadow-sm"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Connection Hub</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#2C1E38] tracking-tight"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-[#2C1E38]/70 max-w-xl text-xs sm:text-sm font-sans leading-relaxed"
          >
            Looking to collaborate, design responsive layouts, or organize database workflows? Drop a line directly below.
          </motion.p>
        </div>

        {/* Layout Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#FAF2F0] border border-[#E5C9C3] rounded-xl p-5 space-y-5 shadow-sm">
              <h3 className="text-sm font-bold text-[#2C1E38] font-display">
                Direct Channels
              </h3>
              
              <div className="space-y-2.5">
                {contactDetails.map((detail, idx) => {
                  const Icon = detail.icon;
                  const isExternal = detail.icon !== Mail && detail.icon !== Phone;
                  return (
                    <motion.a
                      key={idx}
                      href={detail.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.04 * idx }}
                      className="flex items-center space-x-3.5 p-3 rounded-xl border border-[#E5C9C3] bg-white hover:border-[#C28C81] transition-all group shadow-sm"
                    >
                      <div className="p-2 bg-[#FAF2F0] rounded-lg border border-[#E5C9C3] text-[#C28C81]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-mono text-[#2C1E38]/50 uppercase tracking-wider">{detail.label}</p>
                        <p className="text-xs font-semibold text-[#2C1E38] mt-0.5 truncate">
                          {detail.value}
                        </p>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-[#2C1E38]/40 group-hover:text-[#C28C81] transition-colors animate-pulse" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Pitch */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border border-[#E5C9C3] p-5 rounded-xl shadow-sm"
            >
              <h4 className="text-[11px] font-bold text-[#C28C81] uppercase tracking-wider font-mono">
                🎓 Ready for Integration
              </h4>
              <p className="text-xs text-[#2C1E38]/70 leading-relaxed mt-1.5 font-sans">
                Possessing a B.B.A. in Digital Technology and a solid systems coordination research background, I am available to start immediately in <strong className="text-[#C28C81] font-bold font-sans">IT Support</strong> or junior developer assignments.
              </p>
            </motion.div>
          </div>

          {/* Right Side: Interactive Client-Side Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#FAF2F0] border border-[#E5C9C3] p-5 sm:p-6 rounded-2xl shadow-sm"
            >
              <h3 className="text-sm font-bold text-[#2C1E38] font-display mb-4">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="name" className="text-[10px] font-mono text-[#2C1E38]/50 font-semibold uppercase tracking-wider">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full bg-white border border-[#E5C9C3] rounded-lg px-3 py-2 text-xs text-[#2C1E38] placeholder-[#2C1E38]/40 focus:outline-none focus:border-[#C28C81] transition-colors font-sans"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="email" className="text-[10px] font-mono text-[#2C1E38]/50 font-semibold uppercase tracking-wider">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full bg-white border border-[#E5C9C3] rounded-lg px-3 py-2 text-xs text-[#2C1E38] placeholder-[#2C1E38]/40 focus:outline-none focus:border-[#C28C81] transition-colors font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="subject" className="text-[10px] font-mono text-[#2C1E38]/50 font-semibold uppercase tracking-wider">
                    Subject Line
                    </label>
                  <input
                    id="subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    placeholder="Inquiry or Project Details"
                    className="w-full bg-white border border-[#E5C9C3] rounded-lg px-3 py-2 text-xs text-[#2C1E38] placeholder-[#2C1E38]/40 focus:outline-none focus:border-[#C28C81] transition-colors font-sans"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="message" className="text-[10px] font-mono text-[#2C1E38]/50 font-semibold uppercase tracking-wider">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Hello Boripat, let's explore opportunities..."
                    className="w-full bg-white border border-[#E5C9C3] rounded-lg px-3 py-2 text-xs text-[#2C1E38] placeholder-[#2C1E38]/40 focus:outline-none focus:border-[#C28C81] transition-colors font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 bg-[#2C1E38] disabled:bg-[#2C1E38]/50 hover:bg-[#3d2b4e] text-white font-bold rounded-lg transition-all active:translate-y-0.5 duration-205 cursor-pointer text-xs uppercase font-mono tracking-wider shadow-sm"
                >
                  {isSubmitting ? (
                    <span className="flex items-center space-x-1.5 animate-pulse">
                      <span>Transmitting...</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-1.5">
                      <span>Dispatch Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {isSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="border border-[#C28C81] bg-[#FAF2F0] text-[#2C1E38] rounded-lg p-3.5 flex flex-col space-y-1 text-xs font-sans mt-2 shadow-sm"
                    >
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 shrink-0 text-[#C28C81]" />
                        <strong className="font-semibold text-[11px]">Message Transmitted Successfully!</strong>
                      </div>
                      <span className="text-[10px] text-[#2C1E38]/70">Thank you! Boripat will review your connection inquiry soon.</span>
                      {submitError && (
                        <div className="mt-1.5 pt-1.5 border-t border-[#E5C9C3] text-[9px] text-[#C28C81] font-mono leading-relaxed">
                          💡 {submitError}
                        </div>
                      )}
                    </motion.div>
                  )}
                  {submitError && !isSuccess && (
                     <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="border border-red-200 bg-red-50/50 text-red-950 rounded-lg p-3.5 flex flex-col space-y-1 text-xs font-sans mt-2 shadow-sm border-l-4 border-l-red-400"
                     >
                        <div className="font-semibold text-xs text-red-900">Submission Configuration Alert</div>
                        <span className="text-[10.5px] text-red-800 leading-normal">{submitError}</span>
                     </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </motion.div>
          </div>

        </div>

        {/* Footer info/license */}
        <div className="mt-16 pt-6 border-t border-[#E5C9C3] text-center text-[#2C1E38]/50 text-[10px] font-mono space-y-1">
          <p>© {new Date().getFullYear()} Boripat Kemrat. All Creative & Technical Works Reserved.</p>
          <p className="text-[#2C1E38]/40">
            Tailwind CSS • React • Motion • Lucide Icons
          </p>
        </div>

      </div>
    </section>
  );
}
