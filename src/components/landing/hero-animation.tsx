"use client";

import { motion } from "framer-motion";
import { Video, Sparkles, Share2 } from "lucide-react";

export function HeroAnimation() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 z-0" />
      
      {/* Abstract UI Elements */}
      <div className="relative z-10 p-6 h-full flex flex-col">
        {/* Header Mock */}
        <div className="h-8 flex items-center justify-between mb-6">
          <div className="h-4 w-32 bg-primary/20 rounded-full" />
          <div className="flex gap-2">
             <div className="h-8 w-8 rounded-full bg-white/5" />
             <div className="h-8 w-8 rounded-full bg-white/5" />
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 flex-1">
           {/* Sidebar Mock */}
           <div className="col-span-3 space-y-3">
              <div className="h-10 w-full bg-primary/10 rounded-lg border border-primary/20 flex items-center px-3">
                 <Video className="w-4 h-4 text-primary" />
              </div>
              <div className="h-10 w-full bg-white/5 rounded-lg border border-white/5" />
              <div className="h-10 w-full bg-white/5 rounded-lg border border-white/5" />
              <div className="h-10 w-full bg-white/5 rounded-lg border border-white/5" />
           </div>

           {/* Main Content */}
           <div className="col-span-9 space-y-4">
              {/* Upload Area */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="h-32 rounded-xl border-2 border-dashed border-white/10 bg-white/5 flex flex-col items-center justify-center gap-2"
              >
                 <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Video className="w-5 h-5 text-primary" />
                 </div>
                 <div className="text-xs text-muted-foreground font-mono">DRAG & DROP PODCAST.MP4</div>
              </motion.div>

              {/* Clips Grid */}
              <div className="grid grid-cols-3 gap-3">
                 {[1, 2, 3].map((i) => (
                    <motion.div
                       key={i}
                       initial={{ opacity: 0, y: 20 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                       className="aspect-[9/16] bg-black/40 rounded-lg relative overflow-hidden group border border-white/10 hover:border-primary/50 transition-colors"
                    >
                       <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                       
                       {/* Waveform Mock */}
                       <div className="absolute bottom-12 left-2 right-2 flex items-center gap-0.5 h-6">
                          {[...Array(10)].map((_, j) => (
                             <motion.div
                                key={j}
                                className="w-1 bg-primary rounded-full"
                                animate={{ height: [4 + Math.random() * 10, 12 + Math.random() * 10, 4 + Math.random() * 10] }}
                                transition={{ duration: 1, repeat: Infinity, delay: j * 0.05 }}
                             />
                          ))}
                       </div>

                       {/* Captions Mock */}
                       <div className="absolute bottom-4 left-2 right-2 text-center">
                          <div className="bg-black/50 backdrop-blur-sm rounded px-2 py-1 inline-block">
                             <span className="text-[8px] font-bold text-white uppercase">Viral Moment Found</span>
                          </div>
                       </div>
                       
                       {/* Score Badge */}
                       <div className="absolute top-2 right-2 bg-green-500/20 text-green-500 text-[10px] font-bold px-1.5 py-0.5 rounded border border-green-500/30">
                          9.{8 - i}
                       </div>
                    </motion.div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      {/* Processing Overlay Animation */}
      <motion.div
        className="absolute inset-0 z-20 bg-background/80 backdrop-blur-[2px] flex items-center justify-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.5, delay: 2.5 }}
      >
         <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
            <div className="font-mono text-xs text-primary animate-pulse">ANALYZING AUDIO...</div>
         </div>
      </motion.div>
    </div>
  );
}
