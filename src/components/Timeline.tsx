import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, Heart, MapPin, Star, Cake } from 'lucide-react';

interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  icon: 'heart' | 'calendar' | 'map' | 'star' | 'cake';
}

const defaultEvents: TimelineEvent[] = [
  {
    id: '1',
    title: 'Purpose',
    date: '17 March 2023',
    description: 'The day we initiated our journey together, filled with hope and excitement',
    icon: 'heart'
  },
  {
    id: '2',
    title: 'First Date',
    date: '27 March 2023',
    description: 'Movie Date at Crown Mall',
    icon: 'calendar'
  },
  {
    id: '3',
    title: 'First Bike Ride',
    date: '30 March 2023',
    description: 'Bike ride to Plasio Mall',
    icon: 'map'
  },
  {
    id: '4',
    title: "Shrii's B'day",
    date: '7 December 2023',
    description: "Lots of fun and laughter",
    icon: 'cake'
  },
  {
    id: '5',
    title: "Pankaj's B'day",
    date: '25 January 2024',
    description: 'Us celebrating together',
    icon: 'cake'
  },
  {
    id: '6',
    title: 'Varanasi Trip',
    date: '28 March 2024',
    description: "A trip to Varanasi, exploring the city's rich culture and history together",
    icon: 'map'
  },
  {
    id: '7',
    title: "Kaichi Dham Trip",
    date: '13 September 2024',
    description: 'A trip to Kaichi Dham, enjoying the serene beauty and spiritual vibes together',
    icon: 'map'
  },
  {
    id: '8',
    title: 'Nainital Trip',
    date: '3 October 2025',
    description: "A trip to Nainital, exploring the beautiful lakes and mountains together",
    icon: 'map'
  }
];

const iconMap = {
  heart: Heart,
  calendar: Calendar,
  map: MapPin,
  star: Star,
  cake: Cake
};

export const Timeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black py-32 px-4 md:px-8 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto mb-24 text-center relative z-10"
      >
        <h2 className="text-6xl md:text-7xl font-bold text-white tracking-tighter mb-6">
          Our Journey
        </h2>
        <p className="text-xl text-gray-400 font-light tracking-tight">
          Every chapter of our love story
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-1 -ml-0.5 bg-gradient-to-b from-gray-800 to-gray-900">
          <motion.div
            style={{ height: lineHeight }}
            className="w-full bg-gradient-to-b from-pink-500 via-purple-500 to-blue-500 origin-top"
          />
        </div>

        <div className="space-y-24 relative">
          {defaultEvents.map((event, index) => {
            const Icon = iconMap[event.icon] || Heart; // Fallback to Heart icon to prevent undefined crashes
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`flex items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`w-1/2 ${isLeft ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                  <motion.div
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                    className="inline-block backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl relative"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="absolute -inset-1 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 rounded-2xl blur-xl -z-10" />

                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
                      {event.title}
                    </h3>
                    <p className="text-pink-400 font-medium mb-4">{event.date}</p>
                    <p className="text-gray-300 font-light tracking-tight leading-relaxed">
                      {event.description}
                    </p>
                  </motion.div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="absolute left-1/2 -ml-8 w-16 h-16 rounded-full backdrop-blur-xl bg-gradient-to-br from-pink-500 to-purple-600 border-4 border-gray-900 flex items-center justify-center shadow-2xl z-10"
                >
                  <Icon className="w-7 h-7 text-white" />
                </motion.div>

                <div className="w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
