import React from 'react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-[100vh] w-full flex items-center justify-start overflow-hidden bg-paper pt-24">
      <div className="absolute right-0 top-0 h-full w-1/2 z-0 hidden lg:block">
        <img 
          src="https://images.unsplash.com/photo-1550985616-10810253b84d?auto=format&fit=crop&w=1920&q=80"
          alt="Electric Guitar Hero"
          referrerPolicy="no-referrer"
          loading="eager"
          className="w-full h-full object-cover shadow-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-paper" />
      </div>

      <div className="relative z-10 px-6 md:px-24 max-w-7xl">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="space-y-8"
        >
          <div className="space-y-2">
            <span className="label-tiny text-accent">Est. 1994 // High Performance</span>
            <h1 className="text-[18vw] sm:text-[14vw] md:text-[140px] font-display leading-[0.85] tracking-tighter m-0 uppercase">
              STRUM<br />& CO.
            </h1>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-lg md:text-xl text-white/50 font-bold uppercase tracking-tight max-w-xl leading-tight"
          >
            The archive of premium gear. Engineering the sound of tomorrow through the classics of yesterday.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="pt-6"
          >
            <button 
              onClick={() => window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
              className="px-12 py-5 bg-accent text-white rounded-sm text-sm font-black uppercase tracking-widest hover:bg-white hover:text-paper transition-all shadow-2xl active:scale-95"
            >
              Enter the Archive
            </button>
          </motion.div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-12 right-12 hidden xl:flex gap-12 items-end">
        <div className="flex flex-col gap-8">
           <div className="space-y-1">
              <p className="label-tiny">Featured Serial</p>
              <p className="text-sm font-bold uppercase tracking-tight text-accent">#THUNDER-001</p>
           </div>
           <div className="space-y-1">
              <p className="label-tiny">Vault Location</p>
              <p className="text-sm font-bold uppercase tracking-tight">Level 4, Sector B</p>
           </div>
        </div>
      </div>

      <div className="absolute left-6 top-1/2 -rotate-90 origin-left hidden xl:block">
        <span className="label-tiny text-white/20 whitespace-nowrap">PREMIUM GEAR ARCHIVE // AUTHENTICITY GUARANTEED</span>
      </div>
    </section>
  );
}
