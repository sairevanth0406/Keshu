import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

function BirthdayCake3D() {
  const [isLit, setIsLit] = useState(true);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleBlowCandles = () => {
    setIsLit(false);
    setTimeout(() => setIsLit(true), 3000);
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-12">
      {showMessage && (
        <div className="text-center mb-8 animate-fade-in-up">
          <p className="text-xl md:text-2xl text-gray-700 italic">
            "Make a wish, Kesh! 🌟"
          </p>
        </div>
      )}

      <div
        className="relative cursor-pointer group"
        onClick={handleBlowCandles}
      >
        <div className="relative transform transition-transform duration-500 hover:scale-105">
          {/* Cake Base */}
          <div className="relative w-64 h-64 flex flex-col items-center justify-end">
            {/* Candle flames */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 flex gap-8 z-10">
              {[1, 2, 3].map((candle) => (
                <div key={candle} className="relative">
                  {isLit && (
                    <div className="relative">
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                        <div className="w-3 h-8 bg-gradient-to-t from-yellow-400 via-orange-400 to-red-500 rounded-full animate-flicker" />
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-300 rounded-full animate-pulse" />
                      </div>
                      {/* Glow effect */}
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-yellow-400/30 rounded-full blur-md animate-pulse" />
                    </div>
                  )}
                  {/* Candle stick */}
                  <div className="w-2 h-12 bg-gradient-to-b from-pink-300 to-pink-400 rounded-full shadow-lg" />
                </div>
              ))}
            </div>

            {/* Cake layers with 3D effect */}
            <div className="relative w-full">
              {/* Top layer */}
              <div className="relative mb-2">
                <div className="w-56 h-16 mx-auto bg-gradient-to-r from-pink-400 via-pink-300 to-pink-400 rounded-t-3xl shadow-2xl transform perspective-1000 rotate-x-12">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-t-3xl" />
                  {/* Frosting drips */}
                  <div className="absolute -bottom-1 left-8 w-6 h-4 bg-pink-400 rounded-b-full" />
                  <div className="absolute -bottom-1 left-20 w-8 h-5 bg-pink-400 rounded-b-full" />
                  <div className="absolute -bottom-1 right-8 w-6 h-4 bg-pink-400 rounded-b-full" />
                  <div className="absolute -bottom-1 right-20 w-7 h-4 bg-pink-400 rounded-b-full" />
                </div>
                {/* Decorative elements */}
                <div className="absolute top-4 left-12 text-lg animate-bounce" style={{ animationDelay: '0s' }}>🎈</div>
                <div className="absolute top-6 right-12 text-lg animate-bounce" style={{ animationDelay: '0.3s' }}>🎀</div>
              </div>

              {/* Middle layer */}
              <div className="relative mb-2">
                <div className="w-60 h-20 mx-auto bg-gradient-to-r from-orange-400 via-amber-300 to-orange-400 shadow-2xl transform perspective-1000">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
                  {/* Cherry decorations */}
                  <div className="absolute top-2 left-1/4 text-2xl animate-pulse">🍒</div>
                  <div className="absolute top-2 right-1/4 text-2xl animate-pulse" style={{ animationDelay: '0.5s' }}>🍓</div>
                </div>
              </div>

              {/* Bottom layer */}
              <div className="relative">
                <div className="w-64 h-24 mx-auto bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 rounded-b-3xl shadow-2xl transform perspective-1000 rotate-x-12">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-black/10 rounded-b-3xl" />
                  {/* Stars around */}
                  <Sparkles className="absolute -left-8 top-4 text-yellow-400 w-6 h-6 animate-pulse" />
                  <Sparkles className="absolute -right-8 top-4 text-yellow-400 w-6 h-6 animate-pulse" style={{ animationDelay: '0.5s' }} />
                </div>
              </div>

              {/* Plate */}
              <div className="w-72 h-3 mx-auto bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300 rounded-full shadow-lg mt-2" />
            </div>
          </div>
        </div>

        {/* Hover instruction */}
        <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-sm text-gray-600 whitespace-nowrap">Click to blow the candles!</p>
        </div>
      </div>

      {/* Floating emojis */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 text-4xl animate-float-slow">🎊</div>
        <div className="absolute top-1/3 right-1/4 text-4xl animate-float-slow" style={{ animationDelay: '1s' }}>🎉</div>
        <div className="absolute bottom-1/4 left-1/3 text-3xl animate-float-slow" style={{ animationDelay: '2s' }}>✨</div>
        <div className="absolute bottom-1/3 right-1/3 text-3xl animate-float-slow" style={{ animationDelay: '0.5s' }}>🎈</div>
      </div>
    </div>
  );
}

export default BirthdayCake3D;
