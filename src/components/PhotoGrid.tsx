import { motion } from 'framer-motion';

interface Photo {
  id: string;
  url: string;
  name: string;
}

interface PhotoGridProps {
  photos: Photo[];
}

export const PhotoGrid = ({ photos }: PhotoGridProps) => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black py-32 px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto mb-16"
      >
        <h2 className="text-6xl md:text-7xl font-bold text-white tracking-tighter mb-6">
          Captured Moments
        </h2>
        <p className="text-xl text-gray-400 font-light tracking-tight max-w-2xl">
          A collection of our most cherished memories, frozen in time
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{
              rotateX: 10,
              rotateY: 10,
              scale: 1.05,
              z: 50
            }}
            className="group relative perspective-1000"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="relative overflow-hidden rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl">
              <div className="aspect-[4/5] relative">
                <img
                  src={photo.url}
                  alt={photo.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 flex items-end p-6"
              >
                <div className="w-full backdrop-blur-md bg-white/10 rounded-2xl p-4 border border-white/20">
                  <p className="text-white font-medium tracking-tight truncate">
                    {photo.name.replace(/\.[^/.]+$/, '')}
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};
