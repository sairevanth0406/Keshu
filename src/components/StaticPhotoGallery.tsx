import React, { useEffect, useState } from 'react';

type StaticPhotoGalleryProps = {
  images: string[];
};

export default function StaticPhotoGallery({ images }: StaticPhotoGalleryProps) {
  const [selectedSrc, setSelectedSrc] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSrc(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((src, idx) => (
          <div
            key={idx}
            className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all"
            onClick={() => setSelectedSrc(src)}
          >
            <img
              src={src}
              alt={`Photo ${idx + 1}`}
              className="w-full h-48 object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 text-white text-sm font-medium">
                Click to view
              </span>
            </div>
          </div>
        ))}
      </div>

      {selectedSrc && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedSrc(null)}
        >
          <div className="relative max-w-6xl max-h-[90vh]">
            <img
              src={selectedSrc}
              alt="Full size"
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setSelectedSrc(null)}
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white hover:bg-white/30 transition-colors"
            >
              Close
            </button>
            <a
              href={selectedSrc}
              download
              className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white hover:bg-white/30 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              Download
            </a>
          </div>
        </div>
      )}
    </div>
  );
}