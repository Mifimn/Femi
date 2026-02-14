import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Heart, Volume2, VolumeX, Sparkles } from 'lucide-react';

// ==========================================
// 🔧 CONFIGURATION ZONE
// ==========================================
const ASSETS = {
  image: "/aminah.jpg", 
  music: "/fola.mp3", 
};

const LOVE_LETTER = [
  "Happy Valentine’s Day, Aminah.",
  "I wanted to take a moment to tell you that you bring more happiness into my life than you could ever imagine. You are my safe harbor; the only person I can truly turn to when the world feels heavy and I’m stressed.",
  "Honestly, on nights when sleep feels impossible, it is your videos and pictures that bring me peace. I watch them to feel close to you, and it’s that feeling of your presence that finally lets me drift off.",
  "That is why I ask for them so often—they are my comfort, and I am so incredibly grateful that you always share them with me.",
  "I love you, and I will always love you, because you are the one person who chases away my loneliness.",
  "Please forgive me if this message comes later than you expected. You know how I am—I struggle to find the right words, and sometimes I feel like whatever I say won’t be enough to match how I feel inside. It’s just how I was raised.",
  "I’m also surprised that you still love me after all this time, even when I feel like I haven't done enough for you. I honestly don't know why you choose to be part of my boring life, but I am grateful.",
  "I want you to know that no matter what, I will always love you. I am aware of everything. I can call it selfishness because you always make me happy for real.",
  "With all my love,\nMusa"
];

// ==========================================
// 🎨 STYLES & FONTS
// ==========================================
const FontStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap');
    
    .font-romantic { font-family: 'Dancing Script', cursive; }
    .font-elegant { font-family: 'Playfair Display', serif; }
    
    /* Text Glow */
    .text-glow {
      text-shadow: 0 0 15px rgba(255, 105, 180, 0.9);
    }

    /* NEON BORDER ANIMATION */
    @keyframes neonPulse {
      0% {
        box-shadow: 0 0 10px #ff0080, 0 0 20px #ff0080, 0 0 40px #ff0080;
        border-color: #ff69b4;
      }
      50% {
        box-shadow: 0 0 20px #ff0080, 0 0 40px #ff0080, 0 0 60px #ff0080;
        border-color: #ff1493;
      }
      100% {
        box-shadow: 0 0 10px #ff0080, 0 0 20px #ff0080, 0 0 40px #ff0080;
        border-color: #ff69b4;
      }
    }

    .neon-border {
      border: 4px solid #ff69b4;
      animation: neonPulse 2s infinite alternate;
    }

    .custom-scrollbar::-webkit-scrollbar { width: 4px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: rgba(236, 72, 153, 0.05); }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: #db2777; border-radius: 10px; }
  `}</style>
);

// ==========================================
// 🧩 COMPONENTS
// ==========================================

// 1. Floating Love Emojis (Z-Index 50 to float OVER everything)
const FloatingHearts = () => {
  const hearts = ['❤️', '💖', '💘', '💝', '🥰', '🌸', '💓'];
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {Array.from({ length: 25 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl drop-shadow-lg"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: window.innerHeight + 100, 
            opacity: 0,
            scale: 0.5
          }}
          animate={{ 
            y: -100, 
            opacity: [0, 1, 1, 0],
            x: `calc(${Math.random() * 100}vw + ${Math.sin(i) * 100}px)`,
            rotate: [0, 360] 
          }}
          transition={{
            duration: Math.random() * 10 + 8,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear"
          }}
        >
          {hearts[Math.floor(Math.random() * hearts.length)]}
        </motion.div>
      ))}
    </div>
  );
};

// 2. Background Particles (Behind everything)
const ParticleField = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2; 
        this.speedY = Math.random() * 0.5 + 0.2;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.y -= this.speedY;
        if (this.y < 0) this.y = canvas.height;
      }
      draw() {
        ctx.fillStyle = "#ff1493"; 
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < 60; i++) particles.push(new Particle());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    init();
    animate();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};

// 3. 3D Tilt Card
const TiltCard = ({ children }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width - 0.5;
    const yPct = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct * 200);
    y.set(yPct * 200);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      className="relative z-20 w-full max-w-xl perspective-1000"
    >
      {children}
    </motion.div>
  );
};

// ==========================================
// 🚀 MAIN APP
// ==========================================

export default function App() {
  const [stage, setStage] = useState('locked'); 
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const handleStart = () => {
    setStage('opening');
    if (audioRef.current) {
      audioRef.current.volume = 0.6;
      audioRef.current.play().catch(e => console.log("Click interaction needed"));
      setIsPlaying(true);
    }
    setTimeout(() => setStage('open'), 1200);
  };

  const toggleAudio = () => {
    if(!audioRef.current) return;
    if(isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen bg-black text-pink-100 overflow-hidden flex items-center justify-center relative font-sans selection:bg-pink-500">
      <FontStyles />
      <audio ref={audioRef} src={ASSETS.music} loop />
      
      {/* Background Ambience */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-pink-900/20 via-black to-black z-0" />
      <ParticleField />
      
      {/* 💖 Emojis are now HERE, covering the background but floating over content via Z-index 50 */}
      <FloatingHearts />

      {/* --- LOCKED STATE --- */}
      <AnimatePresence>
        {stage === 'locked' && (
          <motion.div
            key="lock"
            className="z-50 cursor-pointer flex flex-col items-center justify-center h-screen w-full bg-black/80 backdrop-blur-sm absolute inset-0"
            onClick={handleStart}
            exit={{ opacity: 0, scale: 1.5, filter: 'blur(20px)' }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <motion.div 
                animate={{ scale: [1, 2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-pink-600 rounded-full blur-[80px]"
              />
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Heart size={120} className="fill-pink-600 text-pink-500 drop-shadow-[0_0_20px_rgba(255,20,147,1)]" />
              </motion.div>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-3xl font-romantic text-glow tracking-widest text-pink-300"
            >
              For Aminah
            </motion.p>
            <p className="text-pink-500/50 text-sm mt-2 font-light">Click to Open</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- OPEN STATE --- */}
      <AnimatePresence>
        {stage === 'open' && (
          <motion.div 
            key="content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="z-30 w-full flex justify-center px-4"
          >
            <TiltCard>
              <div className="relative bg-black/60 backdrop-blur-xl border border-pink-500/50 rounded-[30px] p-8 md:p-12 shadow-[0_0_50px_rgba(236,72,153,0.3)]">
                
                {/* 📸 IMAGE SECTION - NEON GLOWING BORDER */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="relative w-52 h-52 mx-auto mb-10"
                >
                  {/* The Neon Border Class applied here */}
                  <div className="relative w-full h-full rounded-full neon-border overflow-hidden bg-black group">
                    <img 
                      src={ASSETS.image} 
                      alt="Aminah"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => {
                        e.target.style.display = 'none'; 
                        e.target.parentNode.innerHTML = '<div class="flex items-center justify-center h-full text-5xl">👸</div>';
                      }}
                    />
                  </div>
                  
                  {/* Sparkle Icon Badge */}
                  <motion.div 
                    className="absolute bottom-1 right-1 bg-pink-500 p-2 rounded-full border-2 border-white shadow-lg z-10"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                  >
                    <Sparkles size={20} className="text-white" />
                  </motion.div>
                </motion.div>

                {/* 📜 TEXT CONTENT */}
                <div className="space-y-6 text-center max-h-[55vh] overflow-y-auto pr-3 custom-scrollbar relative z-40">
                  {LOVE_LETTER.map((line, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 + (index * 0.4), duration: 1 }}
                      className={`
                        leading-relaxed text-pink-50/90
                        ${index === 0 ? "font-romantic text-4xl text-pink-400 text-glow mb-6" : "font-elegant text-lg md:text-xl"}
                        ${index === LOVE_LETTER.length - 1 ? "font-romantic text-3xl text-pink-500 mt-8 text-glow" : ""}
                      `}
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                {/* Music Button */}
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3 }}
                  onClick={toggleAudio}
                  className="absolute top-6 right-6 p-3 rounded-full bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 transition-all z-50 cursor-pointer"
                >
                  {isPlaying ? <Volume2 size={24} className="text-pink-400" /> : <VolumeX size={24} className="text-gray-500" />}
                </motion.button>
              </div>
            </TiltCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
