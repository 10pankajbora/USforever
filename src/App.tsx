import { useEffect, useState } from 'react';
import { SmoothScroll } from './components/SmoothScroll';
import { CursorFollower } from './components/CursorFollower';
import { HeroSection } from './components/HeroSection';
import { MediaGrid } from './components/MediaGrid';
import { Timeline } from './components/Timeline';
import { VideoSection } from './components/VideoSection';
import { fetchDriveFiles } from './services/GoogleDriveService';

declare module './services/GoogleDriveService' {
  export interface MediaFile {
    id: string;
    name: string;
    url: string;
    isVideo: boolean;
    isImage: boolean;
    mimeType: string;
  }
  export function fetchDriveFiles(): Promise<MediaFile[]>;
}

interface MediaFile {
  id: string;
  name: string;
  url: string;
  isVideo: boolean;
  isImage: boolean;
  mimeType: string;
}

function App() {
  const [media, setMedia] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMedia = async () => {
      try {
        setLoading(true);
        const data = await fetchDriveFiles();
        
        // Force direct stream links for images, keep API URLs for videos
        const processedData = data.map(item => {
          let directUrl = item.url;
          if (directUrl.includes('drive.google.com') && item.isImage) {
            const match = directUrl.match(/[-\w]{25,}/);
            if (match) {
              directUrl = `https://drive.google.com/uc?export=view&id=${match[0]}`;
            }
          }
          return { ...item, url: directUrl };
        });
        
        setMedia(processedData);
        console.log('Fetched media:', processedData);
        if (data.length === 0) {
          setError('No media files found in Google Drive folder');
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load media';
        setError(message);
        console.error('Error loading media:', err);
      } finally {
        setLoading(false);
      }
    };

    loadMedia();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white text-xl font-light tracking-tight">Loading memories...</p>
        </div>
      </div>
    );
  }

  // Prioritize a specific video or image for the hero section
  const preferredHeroVideo = media.find(f => f.isVideo && f.name.includes('7e2dca62f9a54f0fad221e289aed556b'));
  const preferredHeroImage = media.find(f => f.isImage && f.name.startsWith('IMG_20230330_144115'));
  
  const heroVideo = preferredHeroVideo?.url;
  const heroImage = preferredHeroImage?.url || media.find(f => f.isImage)?.url;
  const videoFile = media.find(f => f.isVideo && f.id !== preferredHeroVideo?.id) || media.find(f => f.isVideo);
  console.log('Hero video:', heroVideo);
  console.log('Video file:', videoFile);

  return (
    <SmoothScroll>
      <CursorFollower />
      <div className="bg-black">
        {error && (
          <div className="bg-red-900/20 border border-red-500/30 text-red-400 px-6 py-4 m-4 rounded-lg">
            {error}
          </div>
        )}
        {(heroVideo || heroImage) && <HeroSection videoUrl={heroVideo} imageUrl={heroImage} />}
        {media.length > 0 && <MediaGrid media={media} />}
        <Timeline />
        {videoFile && <VideoSection videoUrl={videoFile.url} />}

        <footer className="bg-gradient-to-b from-black to-gray-950 py-16 px-4 text-center border-t border-white/5">
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-400 text-lg font-light tracking-tight mb-4">
              Made with love and powered by memories
            </p>
            <p className="text-gray-600 text-sm">
              Dynamically loaded from your Google Drive folder
            </p>
          </div>
        </footer>
      </div>
    </SmoothScroll>
  );
}

export default App;
