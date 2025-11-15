import React from 'react';
import StaticPhotoGallery from '../components/StaticPhotoGallery';

export default function PhotosPage() {
  // Update this list to your favorite images under /public/KESH
  const favoriteImages: string[] = [
    '/KESH/11.jpg',
    '/KESH/13.jpg',
    '/KESH/12.jpg',
    '/KESH/14.jpg',
    '/KESH/freshers.jpg',
    '/KESH/2.jpg',
    '/KESH/3.jpg',
    '/KESH/4.jpg',
    '/KESH/6.jpg',
    '/KESH/7.jpg',
    '/KESH/8.jpg',
    '/KESH/9.jpg',
    '/KESH/10.jpg',

  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 pt-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-center mb-12 bg-gradient-to-r from-orange-700 to-amber-700 bg-clip-text text-transparent">
          My Favs
        </h1>
        <StaticPhotoGallery images={favoriteImages} />
      </div>
    </div>
  );
}
