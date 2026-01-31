import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  Send, 
  MapPin,
  ArrowUpRight,
  Copy,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Contact() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.2 });
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 bg-black overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#6C63FF]/10 via-[#00D9FF]/5 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[#00D9FF] text-sm font-medium uppercase tracking-wider">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            Open to data analyst roles, freelance projects, and collaboration opportunities. 
            Let's discuss how I can help drive data-driven decisions for your organization.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div
            className={`space-y-8 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="glass rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3 rounded-lg bg-[#6C63FF]/20">
                    <Mail className="w-6 h-6 text-[#6C63FF]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white/50 text-sm">Email</p>
                    <p className="text-white">iabhiiinav7@gmail.com</p>
                  </div>
                  <button
                    onClick={() => handleCopy('iabhiiinav7@gmail.com', 'email')}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300"
                    aria-label="Copy email"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-5 h-5 text-green-500" />
                    ) : (
                      <Copy className="w-5 h-5 text-white/50" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3 rounded-lg bg-[#00D9FF]/20">
                    <Phone className="w-6 h-6 text-[#00D9FF]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white/50 text-sm">Phone</p>
                    <p className="text-white">+91-7091487694</p>
                  </div>
                  <button
                    onClick={() => handleCopy('+91-7091487694', 'phone')}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300"
                    aria-label="Copy phone"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-5 h-5 text-green-500" />
                    ) : (
                      <Copy className="w-5 h-5 text-white/50" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#10B981]/20">
                    <MapPin className="w-6 h-6 text-[#10B981]" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm">Location</p>
                    <p className="text-white">Delhi, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass rounded-xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Connect Online</h3>
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-6 py-4 glass rounded-lg hover:bg-white/10 transition-all duration-300 group flex-1"
                >
                  <Linkedin className="w-6 h-6 text-[#0077B5]" />
                  <span className="text-white">LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4 text-white/50 ml-auto group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-6 py-4 glass rounded-lg hover:bg-white/10 transition-all duration-300 group flex-1"
                >
                  <Github className="w-6 h-6 text-white" />
                  <span className="text-white">GitHub</span>
                  <ArrowUpRight className="w-4 h-4 text-white/50 ml-auto group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <form onSubmit={handleSubmit} className="glass rounded-xl p-8 space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
              
              <div>
                <label htmlFor="name" className="block text-sm text-white/70 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-[#6C63FF] focus:ring-1 focus:ring-[#6C63FF] transition-all duration-300"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-white/70 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-[#6C63FF] focus:ring-1 focus:ring-[#6C63FF] transition-all duration-300"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-white/70 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-[#6C63FF] focus:ring-1 focus:ring-[#6C63FF] transition-all duration-300 resize-none"
                  placeholder="Tell me about your project or opportunity..."
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#6C63FF] to-[#00D9FF] text-white py-4 text-lg font-medium rounded-lg hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
