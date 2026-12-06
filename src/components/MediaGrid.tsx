import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X } from 'lucide-react';

interface MediaFile {
  id: string;
  name: string;
  url: string;
  isImage: boolean;
  isVideo: boolean;
}

interface MediaGridProps {
  media: MediaFile[];
}

export const MediaGrid = ({ media }: MediaGridProps) => {
  const [selectedMedia, setSelectedMedia] = useState<MediaFile | null>(null);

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
          Our Memories
        </h2>
        <p className="text-xl text-gray-400 font-light tracking-tight max-w-2xl">
          Every photo, every video - a timeline of our love
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {media.map((item, index) => (
          <motion.div
            key={item.id}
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
        onClick={() => setSelectedMedia(item)}
        className="group relative perspective-1000 cursor-pointer"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="relative overflow-hidden rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl">
              <div className="aspect-[4/5] relative bg-black">
                {item.isImage ? (
                  <img
                    src={item.url}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <video
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    controls={false}
                    preload="metadata"
                    autoPlay
                    loop
                    playsInline
                    referrerPolicy="no-referrer"
                  >
                    <source src={item.url} type="video/mp4" />
                  </video>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 flex items-end p-6"
              >
                <div className="w-full backdrop-blur-md bg-white/10 rounded-2xl p-4 border border-white/20">
                  <p className="text-white font-medium tracking-tight truncate">
                    {item.name.replace(/\.[^/.]+$/, '')}
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    {item.isVideo ? '🎬 Video' : '🖼️ Photo'}
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10" />
          </motion.div>
        ))}
      </div>

      {media.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-32"
        >
          <p className="text-gray-400 text-xl font-light tracking-tight">
            No media files found. Check your Google Drive folder.
          </p>
        </motion.div>
      )}

      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMedia(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          >
            <button
              onClick={() => setSelectedMedia(null)}
              className="absolute top-6 right-6 z-[110] text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 p-2 rounded-full backdrop-blur-md"
            >
              <X className="w-6 h-6" />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-6xl w-full max-h-[90vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedMedia.isImage ? (
                <img
                  src={selectedMedia.url}
                  alt={selectedMedia.name}
                  className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <video
                  className="max-w-full max-h-[90vh] rounded-lg shadow-2xl outline-none"
                  controls
                  autoPlay
                  playsInline
                  referrerPolicy="no-referrer"
                >
                  <source src={selectedMedia.url} type="video/mp4" />
                </video>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
