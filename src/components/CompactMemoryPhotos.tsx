import { useState } from 'react';
import { Heart, ZoomIn, X } from 'lucide-react';

interface Photo {
  id: string;
  url: string;
}

interface CompactMemoryPhotosProps {
  memoryId: string;
  memoryTitle: string;
  memoryDescription: string;
}

function CompactMemoryPhotos({ memoryId, memoryTitle, memoryDescription }: CompactMemoryPhotosProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  // Map memory IDs to arrays of static image paths served from /public/KESH
  const memoryPhotos: Record<string, string[]> = {
    'first-meeting': [
      '/KESH/freshers.jpg',
      '/KESH/IMG_20240817_165621.jpg',
      '/KESH/IMG_20240817_165720.jpg',
    ],
    'words-of-wisdom': [
      '/KESH/IMG_20241115_085309.jpg',
      '/KESH/IMG_20241115_085328.jpg',
      '/KESH/IMG_20241115_091114.jpg',
    ],
    'shared-laughter': [
      '/KESH/IMG_20240817_171344.jpg',
      '/KESH/IMG_20240817_171347.jpg',
      '/KESH/IMG_20240817_171350.jpg',
    ],
    'support-in-hard-times': [
      '/KESH/IMG_20240822_165411.jpg',
      '/KESH/IMG_20240822_165416.jpg',
      '/KESH/IMG_20240822_165422.jpg',
    ],
    'celebrations-together': [
      '/KESH/IMG_20240817_170238.jpg',
      '/KESH/IMG_20240817_170332.jpg',
      '/KESH/IMG_20240817_170451.jpg',
    ],
    'life-lessons': [
      '/KESH/IMG_20240806_165123.jpg',
      '/KESH/IMG_20240806_165128.jpg',
      '/KESH/IMG_20240806_165133.jpg',
    ],
  };

  // Use memory-specific images if available, otherwise fallback to a few defaults
  const photoUrls: string[] =
    memoryPhotos[memoryId] ?? [
      '/KESH/IMG_20240806_164818.jpg',
      '/KESH/IMG_20240806_164830.jpg',
      '/KESH/IMG_20240806_165016.jpg',
    ];

  // Build typed photos array
  const photos: Photo[] = photoUrls.map((url, idx) => ({
    id: `${memoryId}-${idx + 1}`,
    url,
  }));

  return (
    <div className="w-full mb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left card */}
        <div className="order-1 lg:order-1 bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-orange-200 shadow-lg">
          <h4 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Heart className="w-6 h-6 text-red-500" />
            {memoryTitle}
          </h4>
          <p className="text-gray-700 leading-relaxed text-base mb-6">
            {memoryDescription}
          </p>
          {/* <div className="pt-6 border-t border-orange-200">
            <p className="text-sm text-gray-600">
            
            </p>
          </div> */}
        </div>

        {/* Right photos grid */}
        <div className="order-2 lg:order-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
            {photos.map((photo, index) => (
              <div
                key={photo.id}
                className={`relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 ${
                  index === 0 ? 'sm:col-span-2 lg:col-span-2 aspect-video' : 'aspect-square'
                }`}
                onClick={() => setSelectedPhoto(photo)}
              >
                <img
                  src={photo.url}
                  alt={`Memory ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <button
                    onClick={(e) => {
                      // prevent parent click from duplicating
                      e.stopPropagation();
                      setSelectedPhoto(photo);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-white hover:text-orange-300 transition-all transform hover:scale-110"
                    aria-label="View photo"
                  >
                    <ZoomIn className="w-8 h-8" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-4 text-center">
            Click to view full size
          </p>
        </div>
      </div>

      {/* Modal / Lightbox */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <img
              src={selectedPhoto.url}
              alt="Memory"
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CompactMemoryPhotos;
