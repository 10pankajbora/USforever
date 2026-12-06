import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface VideoSectionProps {
  videoUrl?: string;
}

export const VideoSection = ({ videoUrl }: VideoSectionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={containerRef}
      className="h-screen relative overflow-hidden flex items-center justify-center"
    >
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-[120%]"
      >
        {videoUrl ? (
          <video
            key={videoUrl}
            autoPlay
            loop
            playsInline
            muted
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-pink-500 via-purple-600 to-blue-700" />
        )}
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-4"
      >
        <motion.h2
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter mb-6"
        >
          Together Forever
        </motion.h2>
        <motion.p
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/90 font-light tracking-tight max-w-3xl mx-auto leading-relaxed"
        >
          Two hearts, one soul, infinite love
        </motion.p>
      </motion.div>
    </section>
  );
};
