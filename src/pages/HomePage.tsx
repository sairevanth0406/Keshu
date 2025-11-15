import { useEffect, useState } from 'react';
import { Heart, Sparkles, Gift, Calendar } from 'lucide-react';
import FloatingCard3D from '../components/FloatingCard3D';
import MemoryGallery from '../components/MemoryGallery';
import WishesSection from '../components/WishesSection';
import AnimatedText from '../components/AnimatedText';
import ConfettiEffect from '../components/ConfettiEffect';
import StaticPhotoGallery from '../components/StaticPhotoGallery';
import ThreeBackground from '../components/ThreeBackground';
// import PhotoGallery from '../components/PhotoGallery';

function HomePage() {
  const [showContent, setShowContent] = useState(false);
  const [showConfetti, setShowConfetti] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const confettiTimer = setTimeout(() => setShowConfetti(false), 8000);
    return () => clearTimeout(confettiTimer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 overflow-hidden relative">
      <ThreeBackground />
      {showConfetti && <ConfettiEffect />}

      {/* Floating sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 20}s`,
            }}
          >
            <Sparkles className="text-amber-300 opacity-20" size={16} />
          </div>
        ))}
      </div>

      {/* Soft background light circles */}
      <div
        className="absolute w-96 h-96 bg-gradient-to-br from-orange-200/30 to-amber-300/30 rounded-full blur-3xl pointer-events-none transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          left: '10%',
          top: '20%',
        }}
      />
      <div
        className="absolute w-96 h-96 bg-gradient-to-br from-red-200/30 to-orange-300/30 rounded-full blur-3xl pointer-events-none transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(${-mousePosition.x * 0.02}px, ${-mousePosition.y * 0.02}px)`,
          right: '10%',
          bottom: '20%',
        }}
      />

      {/* Main content */}
      <div className={`relative z-10 transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        {/* Hero Section */}
        <section id="hero" className="min-h-screen flex items-center justify-center px-4 py-20 pt-32">
          <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center">
            
            {/* 🎁 Centered Gift */}
            <div className="flex justify-center items-center mb-8">
              <Gift
                className="w-24 h-24 text-orange-600 transition-transform duration-700 ease-in-out animate-bounce"
                style={{
                  transformOrigin: 'center',
                  animation: 'pop-in 1s ease-out, bounce 2s infinite',
                }}
              />
            </div>

            <div className="text-center flex flex-col items-center justify-center">
  <div className="w-full">
    <AnimatedText
      text="Happy Birthday"
      className="text-6xl md:text-7xl font-bold leading-snug bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 bg-clip-text text-transparent mb-2 block"
    />
  </div>
  <div className="w-full">
    <AnimatedText
      text="Keshav"
      className="text-6xl md:text-8xl font-bold text-orange-700 mt-2 block"
      delay={0.5}
    />
  </div>
</div>


            {/* Paragraphs */}
            <div className="space-y-4 max-w-3xl mx-auto">
              <p className="text-2xl md:text-3xl text-gray-700 leading-relaxed animate-fade-in-up" style={{ animationDelay: '1s' }}>
                To someone who means the world to me
              </p>
              <p className="text-xl md:text-2xl text-gray-600 leading-relaxed animate-fade-in-up" style={{ animationDelay: '1.3s' }}>
                You're not just a friend, Kesh you're family.
              </p>
              <p className="text-xl md:text-2xl text-gray-600 leading-relaxed animate-fade-in-up" style={{ animationDelay: '1.6s' }}>
                A father figure, a guide, a blessing in my life.
              </p>
            </div>

            {/* Hearts */}
            <div className="mt-12 flex justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '1.9s' }}>
              <Heart className="text-red-500 w-8 h-8 animate-pulse" />
              <Heart className="text-red-500 w-8 h-8 animate-pulse" style={{ animationDelay: '0.2s' }} />
              <Heart className="text-red-500 w-8 h-8 animate-pulse" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-orange-700 to-amber-700 bg-clip-text text-transparent">
              What You Mean to Me
            </h2>
            <FloatingCard3D />
          </div>
        </section>

        {/* Memories Section */}
        <section id="memories" className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-7xl mx-auto w-full">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-orange-700 to-amber-700 bg-clip-text text-transparent">
              Cherished Memories
            </h2>
            <MemoryGallery />
          </div>
        </section>

        {/* Wishes Section */}
        <section id="wishes" className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-5xl mx-auto w-full">
            <WishesSection />
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 text-center relative">
          <div className="absolute inset-0 flex justify-center items-center gap-12 opacity-10 pointer-events-none">
            <span className="text-8xl animate-float-slow">🎈</span>
            <span className="text-8xl animate-float-slow" style={{ animationDelay: '1s' }}>🎁</span>
            <span className="text-8xl animate-float-slow" style={{ animationDelay: '2s' }}>🎊</span>
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Calendar className="text-orange-600 w-6 h-6" />
              <p className="text-2xl font-semibold text-gray-700">
                A Day to Celebrate You
              </p>
            </div>
            <p className="text-lg text-gray-600 mb-2">
              May this year bring you endless joy, health, and happiness
            </p>
            <p className="text-xl font-bold text-orange-700 mb-6">
              Love you always, Kesh! 🎂
            </p>
            <div className="mt-6 flex justify-center gap-2">
              {[...Array(7)].map((_, i) => (
                <Heart
                  key={i}
                  className="text-red-400 w-4 h-4 animate-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default HomePage;
// {
//   <section className="mt-16">
//     <h2 className="text-2xl font-bold text-center mb-6">Memories Gallery</h2>
//     <PhotoGallery memoryId="general" />
//   </section>
// }
