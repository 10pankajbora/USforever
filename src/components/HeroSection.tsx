import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface HeroSectionProps {
  imageUrl?: string;
  videoUrl?: string;
}

export const HeroSection = ({ imageUrl, videoUrl }: HeroSectionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.25], [1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.25], [0, -100]);

  // Make the quote appear immediately after the image fades out
  const quoteOpacity = useTransform(scrollYProgress, [0.2, 0.3, 0.8, 0.9], [0, 1, 1, 0]);
  const quoteY = useTransform(scrollYProgress, [0.2, 0.3], [50, 0]);

  return (
    <div ref={containerRef} className="h-[300vh] relative">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-black">
        <motion.div
          style={{ scale, opacity, y }}
          className="relative w-full h-full"
        >
          {videoUrl ? (
            <video
              key={videoUrl}
              poster={imageUrl}
              autoPlay
              loop
              muted
              defaultMuted
              playsInline
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            >
              <source src={videoUrl} type="video/mp4" />
            </video>
          ) : imageUrl ? (
            <img
              src={imageUrl}
              alt="Hero"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
        </motion.div>

        {/* New Quote Section */}
        <motion.div
          style={{ opacity: quoteOpacity, y: quoteY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-pink-200 tracking-wide mb-6 max-w-4xl leading-relaxed italic">
            "In you, I've found the love of my life and my closest, truest friend."
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl font-light tracking-wide leading-relaxed">
            Every laugh we share and every memory we make adds another beautiful page to our story. Here is a timeline of our love.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
