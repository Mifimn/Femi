import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Printer, 
  Layers, 
  Zap, 
  Phone, 
  MapPin, 
  ArrowRight, 
  Menu, 
  X, 
  CheckCircle2, 
  Palette,
  ScanLine,
  Box,
  Quote,
  Star
} from 'lucide-react';

// --- CURATED ASSETS ---
const ASSETS = {
  hero: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop", 
  machine: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?q=80&w=2574&auto=format&fit=crop",
  neon: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2370&auto=format&fit=crop", 
  packaging: "https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=2370&auto=format&fit=crop" 
};

// --- COMPONENTS ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/10"
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 via-fuchsia-500 to-yellow-400 rounded flex items-center justify-center">
              <Printer size={20} className="text-black" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white uppercase">
              POP<span className="text-fuchsia-500">.NG</span>
            </span>
          </div>

          <div className="hidden md:flex gap-8 text-sm font-bold text-slate-300 uppercase tracking-widest">
            {['Services', 'Work', 'Reviews', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-cyan-400 transition-colors">{item}</a>
            ))}
          </div>

          <button onClick={() => setIsOpen(true)} className="md:hidden text-white">
            <Menu />
          </button>

          <a href="#contact" className="hidden md:block bg-white text-black px-6 py-2 rounded font-bold uppercase text-xs hover:bg-cyan-400 transition-colors">
            Start Project
          </a>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center gap-8"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 text-white"><X size={32}/></button>
            {['Home', 'Services', 'Work', 'Reviews', 'Contact'].map(link => (
              <a key={link} onClick={() => setIsOpen(false)} href={`#${link.toLowerCase()}`} className="text-4xl font-black text-white uppercase hover:text-fuchsia-500">{link}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-slate-950">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img src={ASSETS.hero} alt="Ink Background" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: '100%' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-yellow-400 mb-8"
          />
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl lg:text-9xl font-black text-white uppercase leading-[0.9] tracking-tighter mb-8"
          >
            Ink Meets <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Intellect.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-400 max-w-2xl font-light mb-12"
          >
            Ilorin's premier industrial printing house. From massive billboards to precision packaging, we execute with military-grade quality.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#contact" className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-8 py-4 font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
              <Zap size={20} /> Get A Quote
            </a>
            <a href="#work" className="border border-white/20 hover:bg-white hover:text-black text-white px-8 py-4 font-bold uppercase tracking-widest flex items-center justify-center transition-all">
              View Portfolio
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 right-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono text-cyan-400 uppercase rotate-90 origin-right translate-x-4 mb-8">Scroll Down</span>
        <div className="w-[1px] h-16 bg-white/20">
          <div className="w-full h-1/2 bg-cyan-400" />
        </div>
      </motion.div>
    </section>
  );
};

const Ticker = () => {
  return (
    <div className="bg-cyan-400 py-4 overflow-hidden -rotate-1 border-y-4 border-black z-20 relative">
      <div className="whitespace-nowrap flex gap-16 animate-marquee">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-4xl font-black text-black uppercase italic tracking-tighter">
            OFFSET PRINTING • LARGE FORMAT • BRANDING • PACKAGING •
          </span>
        ))}
      </div>
    </div>
  );
};

const ServiceCard = ({ icon: Icon, title, desc, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="group bg-slate-900 border border-white/5 p-8 hover:border-cyan-400/50 transition-colors relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all" />
    <Icon size={40} className="text-fuchsia-500 mb-6 group-hover:scale-110 transition-transform duration-500" />
    <h3 className="text-2xl font-bold text-white uppercase mb-4">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm">{desc}</p>
    <div className="w-8 h-1 bg-slate-800 mt-8 group-hover:bg-cyan-400 transition-colors" />
  </motion.div>
);

const Services = () => {
  return (
    <section id="services" className="py-32 bg-slate-950 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
              Our <span className="text-cyan-400">Capabilities</span>
            </h2>
          </div>
          <p className="text-slate-500 max-w-sm text-right mt-4 md:mt-0 font-mono text-sm">
            EQUIPPED WITH THE LATEST HEIDELBERG & ROLAND MACHINERY.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceCard delay={0.1} icon={Layers} title="Offset Printing" desc="High-volume production for magazines, books, and flyers. Crisp text, vibrant colors, and cost-effective scaling." />
          <ServiceCard delay={0.2} icon={ScanLine} title="Large Format" desc="Billboards, vinyl banners, and roll-up stands. Weather-resistant inks that dominate the visual landscape." />
          <ServiceCard delay={0.3} icon={Box} title="Packaging" desc="Custom die-cut boxes, product labels, and bags. Structural design that protects and sells your product." />
          <ServiceCard delay={0.4} icon={Palette} title="Branding" desc="Vehicle wraps, office branding, and corporate identity suites. Cohesive visual systems for your business." />
        </div>
      </div>
    </section>
  );
};

const WorkShowcase = () => {
  return (
    <section id="work" className="py-32 bg-black text-white">
      <div className="container mx-auto px-6">
         <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16 text-center">
            Recent <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-yellow-500">Output</span>
         </h2>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div whileHover={{ scale: 0.98 }} className="relative aspect-square md:aspect-[4/3] group overflow-hidden bg-slate-900">
              <img src={ASSETS.neon} alt="Signage" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-3xl font-black uppercase italic">Neon & 3D Signage</h3>
                <p className="text-cyan-400 font-mono text-sm">LAGOS TECH WEEK</p>
              </div>
            </motion.div>

            <motion.div whileHover={{ scale: 0.98 }} className="relative aspect-square md:aspect-[4/3] group overflow-hidden bg-slate-900">
              <img src={ASSETS.machine} alt="Press" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-3xl font-black uppercase italic">Industrial Offset</h3>
                <p className="text-fuchsia-500 font-mono text-sm">CORPORATE ANNUAL REPORTS</p>
              </div>
            </motion.div>
         </div>
      </div>
    </section>
  );
};

// --- NEW TESTIMONY SECTION ---
const Testimonials = () => {
  const reviews = [
    {
      id: "ORD-9201",
      name: "Kwara Hotels",
      role: "HOSPITALITY",
      text: "The menus and brochures they printed redefined our brand image. Sharp, durable, and classy.",
      stars: 5
    },
    {
      id: "ORD-8842",
      name: "Unilorin SUG",
      role: "EDUCATION",
      text: "We needed 5,000 campaign flyers in 24 hours. PrintOnPoint didn't just meet the deadline; they crushed it.",
      stars: 5
    },
    {
      id: "ORD-9931",
      name: "Bolt Ilorin",
      role: "LOGISTICS",
      text: "Vehicle branding is an art, and these guys are the masters. Our fleet looks incredible on the road.",
      stars: 5
    }
  ];

  return (
    <section id="reviews" className="py-32 bg-slate-950 text-white border-t border-white/5 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
            Client <span className="text-yellow-400">Verifications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-fuchsia-500" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-slate-900 border border-white/10 p-8 rounded-none relative group hover:border-yellow-400/50 transition-colors"
            >
              <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                <span className="font-mono text-xs text-cyan-400">TICKET: {r.id}</span>
                <div className="flex gap-1">
                  {[...Array(r.stars)].map((_, idx) => (
                    <Star key={idx} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              <Quote className="text-white/20 mb-4 group-hover:text-fuchsia-500 transition-colors" size={40} />

              <p className="text-lg text-slate-300 mb-8 font-light italic leading-relaxed">"{r.text}"</p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center font-bold text-white">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold uppercase tracking-wide">{r.name}</div>
                  <div className="text-xs text-slate-500 font-mono">{r.role}</div>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="absolute -top-3 -right-3 bg-green-500 text-black text-[10px] font-black uppercase px-2 py-1 rotate-12 opacity-0 group-hover:opacity-100 transition-opacity">
                Verified Output
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-slate-950 pt-32 pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 mb-24">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none mb-8">
              Ready to <br/><span className="text-yellow-400">Print?</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Stop settling for faded colors and missed deadlines. Join the roster of elite Nigerian brands trusting PrintOnPoint.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-cyan-400 border border-white/10">
                  <Phone />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold">Call Us (24/7)</p>
                  <p className="text-2xl font-bold font-mono">0802 316 9274</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-fuchsia-500 border border-white/10">
                  <MapPin />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold">Visit The Press</p>
                  <p className="text-xl font-bold">Oko Erin, Ilorin, Kwara State</p>
                </div>
              </div>
            </div>
          </div>

          <form className="w-full lg:w-1/2 bg-white/5 p-8 md:p-12 border border-white/10 backdrop-blur-sm">
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Name</label>
                <input type="text" className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-cyan-400 outline-none transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Phone</label>
                <input type="text" className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-cyan-400 outline-none transition-colors" placeholder="080..." />
              </div>
            </div>
            <div className="mb-6">
              <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Project Details</label>
              <textarea rows="4" className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-cyan-400 outline-none transition-colors" placeholder="I need 500 brochures..."></textarea>
            </div>
            <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-black uppercase py-5 hover:scale-[1.02] transition-transform">
              Send Request
            </button>
          </form>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-bold text-slate-600 uppercase tracking-widest">
          <p>&copy; 2025 PrintOnPoint NG Ltd.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="bg-slate-950 min-h-screen font-sans selection:bg-cyan-400 selection:text-black">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
      <Navbar />
      <Hero />
      <Ticker />
      <Services />
      <WorkShowcase />
      <Testimonials /> 
      <Footer />
    </div>
  );
};

export default App;